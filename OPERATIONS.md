# jslet operating guardrails

## Product focus

jslet exists to help an engineering team make two kinds of decision:

1. **Cloud FinOps** — quantify network, storage, managed-service,
   observability and commitment costs before they appear on an invoice.
2. **AI inference** — quantify model/API, VRAM, context, latency, GPU and
   capacity trade-offs before a deployment is selected.

General developer utilities remain available as privacy-first browser tools.
They are not a reason to publish unrelated tools or articles.

## Publish gate

Before adding a calculator, article, landing page or navigation link, answer
all of the following:

- Which of the two decision areas does it serve?
- What concrete decision will the reader make after using it?
- Which input assumptions and price/source dates are visible to the reader?
- Which existing model or research page will it link to?

If the answer to the first two questions is not specific, do not publish it on
the primary site surface. A utility can be placed under /dev-tools only when
it is small, client-side and clearly labelled as a utility.

## Information architecture

- Home: decision entry points, not an exhaustive tool catalogue.
- Primary navigation: Cloud FinOps, AI inference, reliability economics,
  research and a secondary utilities path.
- Research: new work belongs to Cloud FinOps or AI inference; older
  implementation notes remain an archive, rather than being deleted.
- Each new model should link to its explanatory research where available, and
  each research page should link to the practical model it explains.

## Release checks

Run these checks before a deploy:

~~~
node --check nav.js
$links = [regex]::Matches((Get-Content -Raw index.html), 'href="/([^"#?]+)"') | ForEach-Object { $_.Groups[1].Value }
$links | Sort-Object -Unique
~~~

Then manually check the home page at desktop and mobile widths, a calculator,
an article and an embed page. Confirm that the navigation works with JavaScript
enabled and that the no-script fallback remains usable.

## External configuration still required

Repository files cannot set an apex-domain redirect or Search Console
ownership. Configure these in the hosting/DNS account:

1. Choose https://www.jslet.com as the canonical host.
2. Add one **301 redirect** from https://jslet.com/* to
   https://www.jslet.com/$1, preserving path and query string. Do this as a
   host-aware Cloudflare/DNS edge rule, not in _redirects, so the www host
   does not loop.
3. Verify both host variants in Google Search Console, submit
   https://www.jslet.com/sitemap.xml, and select the www property for
   reporting.
4. Review price-sensitive models on a fixed cadence and update their
   “last checked” date with the source change.

The cache policy in _headers intentionally keeps all pages fresh within five
minutes; it favours current pricing guidance over a stale static-page cache.
