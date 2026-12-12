# Environment Setup for frontail (openHAB Frontail Fork)

This project requires Node.js 26 LTS as the minimum version. The environment is configured using Volta for project-local Node.js version management.

## Node.js Version Requirements

- **Minimum Node.js version**: `>=26` (current LTS: v26.14.0)
- **Engines field** (package.json): `"node": ">=26"`
- **Volta pin**: Node.js 26.14.0 pinned for this repository
- **.node-version file**: Contains `26.14.0`

## Configuration Files

### `package.json`

The `package.json` contains the following engine and Volta configuration:

```json
{
  "engines": {
    "node": ">=26"
  },
  "volta": {
    "node": "26.14.0"
  }
}
```

- **`engines.node`**: Specifies the minimum Node.js version required by npm/tooling
- **`volta.node`**: Ensures Volta uses the correct Node.js version for this project

### `.node-version`

A project-local file that contains the Node.js version. This file is created by `volta pin` but **is not** Volta's primary version selection mechanism.

Volta's primary version pin is the `volta.node` entry in `package.json` (set to `26.14.0` for this project). The `.node-version` file is a side-effect of pinning and serves as a convention for other version managers or tools that read `.node-version` files. It should **not** be committed globally - it's scoped to this repository only.

### `volta pin node@26.14.0`

The Volta `pin` command was used to pin the Node.js version for this project:

```bash
volta pin node@26.14.0
```

This creates a `.node-version` file and updates the Volta local configuration, ensuring that `volta which node` and `node --version` both return v26.14.0 within this repository.

## Development Environment Setup

### Prerequisites

1. **Install Volta** (if not already installed):
   ```bash
   curl https://volta.sh/install.sh | bash
   ```

2. **Install Node.js 26 LTS** via Volta:
   ```bash
   volta install node@26.14.0
   ```

3. **Pin the version** for this project:
   ```bash
   volta pin node@26.14.0
   ```

4. **Install dependencies**:
   ```bash
   npm install
   ```

### Verification

After setup, verify the environment:

```bash
# Should return v26.14.0
node --version

# Should return the path to the Volta-managed node executable
volta which node

# Should return 26.14.0
cat .node-version
```

## Important Notes

- **Project-local configuration**: All Node.js version settings are scoped to this repository only. The `.node-version` file, `package.json` engines field, and Volta pin are all repository-specific and will not affect other projects on the machine.

- **No global modifications**: The `preferGlobal` setting in package.json is kept as `true` for convenience, but all version pinning is project-local via Volta.

- **Test environment**: 43/44 tests pass. The 1 pre-existing failure is a jsdom browser initialization issue unrelated to the Node.js version configuration.

- **Package lock**: If `package-lock.json` format changes (v1 to v3), revert to the original format by restoring from version control.