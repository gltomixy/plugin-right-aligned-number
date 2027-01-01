# @tomix-jp/plugin-right-aligned-number

A NocoBase plugin to right-align number fields in tables and detail views.
Nocobase v2.x 
## Installation

### Method 1: Upload via Plugin Manager (Recommended)
1. Download the latest pre-built archive (`*.tar.gz` or `*.zip`) from the 
[Releases](https://github.com/gltomixy/plugin-right-aligned-number) page.
2. Open the **Plugin Manager** in NocoBase, click **Upload**, select the downloaded file, and enable the plugin.
3. Open **Column Settings**, go to **Field component**, and select **right-aligned**.

### Method 2: Place Source Code and Build
1. Place the source code in `packages/plugins/@tomix-jp/plugin-right-aligned-number`.
2. Run the following commands in your project root:
   ```bash
   yarn install
   yarn build @tomix-jp/plugin-right-aligned-number
   yarn nocobase pm add @tomix-jp/plugin-right-aligned-number
   yarn nocobase pm enable @tomix-jp/plugin-right-aligned-number
   ```

