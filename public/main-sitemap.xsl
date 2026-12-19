<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <!-- Shows the XML sitemaps as a table in a browser. Search engines read the XML itself. -->
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap</title>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex, follow"/>
        <style type="text/css">
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; color: #444; }
          #sitemap { max-width: 980px; margin: 0 auto; padding: 0 16px; }
          #sitemap__table { width: 100%; border: solid 1px #ccc; border-collapse: collapse; }
          #sitemap__table tr td.loc { direction: ltr; }
          #sitemap__table tr th { text-align: left; }
          #sitemap__table tr td, #sitemap__table tr th { padding: 10px; }
          #sitemap__table tr:nth-child(odd) td { background-color: #eee; }
          a { color: inherit; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div id="sitemap">
          <div id="sitemap__header">
            <h1>XML Sitemap</h1>
            <p>This is an XML Sitemap, meant for consumption by search engines.<br/>
            You can find more information about XML sitemaps on <a href="https://www.sitemaps.org/">sitemaps.org</a>.</p>
          </div>
          <div id="sitemap__content">
            <xsl:choose>
              <xsl:when test="sitemap:sitemapindex">
                <p class="text">This XML Sitemap Index file contains <xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/> sitemaps.</p>
                <table id="sitemap__table">
                  <thead><tr><th class="loc">Sitemap</th><th class="lastmod">Last Modified</th></tr></thead>
                  <tbody>
                    <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                      <tr>
                        <td class="loc"><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                        <td class="lastmod"><xsl:value-of select="sitemap:lastmod"/></td>
                      </tr>
                    </xsl:for-each>
                  </tbody>
                </table>
              </xsl:when>
              <xsl:otherwise>
                <p class="text">This XML Sitemap contains <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URLs. <a href="/sitemap_index.xml">Back to the sitemap index</a></p>
                <table id="sitemap__table">
                  <thead><tr><th class="loc">URL</th><th class="lastmod">Last Modified</th></tr></thead>
                  <tbody>
                    <xsl:for-each select="sitemap:urlset/sitemap:url">
                      <tr>
                        <td class="loc"><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                        <td class="lastmod"><xsl:value-of select="sitemap:lastmod"/></td>
                      </tr>
                    </xsl:for-each>
                  </tbody>
                </table>
              </xsl:otherwise>
            </xsl:choose>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
