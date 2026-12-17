# auto-log

`auto-log` writes daily Garmin running stats into a Google Sheet. It is currently a single-user Python CLI

## Requirements

- Python 3.13+
- [uv](https://docs.astral.sh/uv/)
- Garmin Connect account
- Google account
- Google Cloud project with:
  - Google Sheets API enabled
  - OAuth client credentials
  - your Google account added as a test user, if the OAuth app is unpublished

## Setup

1. Install dependencies:

   ```sh
   uv sync
   ```

2. Add your Google OAuth client secret to the project root as `credentials.json`.

3. Set Garmin credentials, or enter them when prompted:

   ```sh
   export GARMIN_EMAIL="you@example.com"
   export GARMIN_PASSWORD="your-password"
   ```

   Garmin tokens are stored in `~/.garminconnect` by default. Override that location with:

   ```sh
   export GARMINTOKENS="/path/to/garmin_tokens"
   ```

4. Set the target spreadsheet ID in `write_cells.py`:

   ```python
   SPREADSHEET_ID = "your-spreadsheet-id"
   ```

5. Run once and complete the Google OAuth flow in your browser:

   ```sh
   uv run write_cells.py
   ```

   This creates `token.json`, which is reused on later runs.

## Usage

Run:

```sh
uv run write_cells.py
```

On success, expect three lines like:

```text
1 cells updated.
1 cells updated.
1 cells updated.
```

Then check columns `K`, `L`, and `P` in today's row.


## Secrets

These files and directories contain authentication secrets:

- `credentials.json`
- `token.json`
- `~/.garminconnect`


## Support

Open a GitHub issue for bugs or setup problems.


