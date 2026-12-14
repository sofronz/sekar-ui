import { GlobalRegistrator } from "@happy-dom/global-registrator";

/** Daftarkan DOM global untuk seluruh test Bun. */
GlobalRegistrator.register({ url: "http://localhost/" });

// API browser yang belum lengkap di happy-dom.
Object.defineProperty(window, "scrollTo", { value: () => undefined, writable: true });
Element.prototype.scrollIntoView = () => undefined;
