// BOTs-HQ-Public seed entry point.
// Exists so CodeQL default setup has a JavaScript source to analyze on push.

export function greet(name) {
  if (!name || typeof name !== "string") {
    return "Hello, world!";
  }
  return "Hello, " + name + "!";
}

export function add(a, b) {
  return Number(a) + Number(b);
}

export function multiply(a, b) {
  return Number(a) * Number(b);
}
