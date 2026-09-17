# Engineering guidance

- Keep each utility usable independently of the CLI.
- Return predictable typed errors and test malformed as well as valid inputs.
- Never print environment values or imply that decoding a JWT verifies its signature.
- Prefer platform APIs over dependencies when behavior can be implemented safely and clearly.
- Keep CLI output script-friendly and send errors to stderr.
