declare module 'baffle' {
  interface BaffleOptions {
    characters?: string;
    speed?: number;
  }

  interface BaffleInstance {
    set(options: BaffleOptions): BaffleInstance;
    start(): BaffleInstance;
    reveal(duration?: number, delay?: number): BaffleInstance;
  }

  function baffle(selector: string): BaffleInstance;
  export = baffle;
}