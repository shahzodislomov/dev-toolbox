export class ToolboxError extends Error {
  constructor(message: string, readonly code: string) {
    super(message);
    this.name = "ToolboxError";
  }
}
