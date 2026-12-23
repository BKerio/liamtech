/**
 * The Bootstrap-based stylesheets the admin area (and the admin login page) are built on.
 * The public site does not use them, so they are loaded only where they are needed.
 */
export default function LegacyStyles() {
  return (
    <>
      <link rel="stylesheet" href="/static/webpack_bundles/main.css" precedence="legacy" />
      <link rel="stylesheet" href="/static/app.css" precedence="legacy-overrides" />
    </>
  );
}
