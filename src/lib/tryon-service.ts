import type { Product } from "./types";

export interface TryOnSession {
  id: string;
  mode: "demo" | "live";
  productId: string;
}

export interface TryOnProvider {
  createSession(product: Product): Promise<TryOnSession>;
  connectCamera(video: HTMLVideoElement): Promise<MediaStream | null>;
  changeProduct(session: TryOnSession, product: Product): Promise<TryOnSession>;
  endSession(session: TryOnSession, stream: MediaStream | null): Promise<void>;
}

/**
 * Demo adapter: deliberately returns only camera access and catalog state.
 * It never turns a still photo into a claimed AI result.
 */
export class DemoTryOnProvider implements TryOnProvider {
  async createSession(product: Product): Promise<TryOnSession> {
    return { id: `demo-${Date.now()}`, mode: "demo", productId: product.id };
  }

  async connectCamera(video: HTMLVideoElement): Promise<MediaStream | null> {
    if (!navigator.mediaDevices?.getUserMedia) return null;
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    video.srcObject = stream;
    await video.play();
    return stream;
  }

  async changeProduct(session: TryOnSession, product: Product): Promise<TryOnSession> {
    return { ...session, productId: product.id };
  }

  async endSession(_session: TryOnSession, stream: MediaStream | null): Promise<void> {
    stream?.getTracks().forEach((track) => track.stop());
  }
}

/**
 * Integration seam for AnyWear Studio. Browser code should call our server-side
 * proxy, which owns provider credentials and WebRTC negotiation. No provider
 * request is made until that backend endpoint and credentials are configured.
 */
export class AnyWearTryOnProvider implements TryOnProvider {
  constructor(private readonly backendProxyUrl: string) {}

  async createSession(product: Product): Promise<TryOnSession> {
    const response = await fetch(this.backendProxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", productId: product.id }),
    });
    if (!response.ok) throw new Error("Virtual try-on provider is unavailable");
    return (await response.json()) as TryOnSession;
  }

  async connectCamera(video: HTMLVideoElement): Promise<MediaStream | null> {
    return new DemoTryOnProvider().connectCamera(video);
  }

  async changeProduct(session: TryOnSession, product: Product): Promise<TryOnSession> {
    const response = await fetch(this.backendProxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "change", sessionId: session.id, productId: product.id }),
    });
    if (!response.ok) throw new Error("Could not change the garment");
    return (await response.json()) as TryOnSession;
  }

  async endSession(session: TryOnSession, stream: MediaStream | null): Promise<void> {
    stream?.getTracks().forEach((track) => track.stop());
    await fetch(this.backendProxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "end", sessionId: session.id }),
    });
  }
}

export function createTryOnProvider(): TryOnProvider {
  // AnyWear has no configured server proxy in this MVP, so always use the
  // clearly labelled demo adapter rather than implying a live AI connection.
  return new DemoTryOnProvider();
}
