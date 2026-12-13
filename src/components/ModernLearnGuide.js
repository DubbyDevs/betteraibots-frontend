import React from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import AffiliateDisclosure from './AffiliateDisclosure';
import './ModernLearnGuide.css';

export default function ModernLearnGuide({
  guide,
  shareSection,
  relatedArticles = [],
  fromPage = '/learn'
}) {
  if (!guide) return null;

  const {
    name,
    url,
    displayDomain,
    category,
    accessLabel,
    backLink = '/apps?section=paid',
    backLabel = 'Back to Paid Apps',
    browseMoreLabel = 'Browse More Paid AI Apps',
    date,
    logo,
    heroImage,
    heroImageAlt,
    hideHeroBadge = false,
    videoGuide,
    wideBanner,
    wideBannerAlt,
    showcaseBg,
    headline,
    tagline,
    introParagraphs = [],
    primaryCtaLabel,
    stats = [],
    toc = [],
    whatIs,
    howItWorks,
    showcaseCta,
    featuresTitle = 'Key Features',
    featuresEyebrow = 'Platform Capabilities',
    features = [],
    workflowSection,
    pricing,
    steps,
    whoIsItFor,
    whatMakesDifferent,
    comparison,
    prosCons,
    benefits = [],
    humanConnection,
    faqs,
    markdownSections = [],
    notice,
    finalThoughts,
    disclaimer
  } = guide;

  const hasMarkdownSections = markdownSections.length > 0;
  const firstExploreTarget =
    hasMarkdownSections && markdownSections[0]?.id ? `#${markdownSections[0].id}` : '#features';
  const firstExploreLabel = hasMarkdownSections ? 'Read Full Guide' : 'Explore Key Features';

  const renderShowcaseCard = () =>
    wideBanner ? (
      <div className="mlg-showcase">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mlg-showcase__banner-wrap"
          style={showcaseBg ? { background: showcaseBg } : undefined}
          aria-label={`Open ${name}`}
        >
          <img
            src={wideBanner}
            alt={wideBannerAlt || `${name} banner`}
            className="mlg-showcase__banner"
          />
        </a>
        <div className="mlg-showcase__bar">
          <div className="mlg-showcase__copy">
            <h3>{showcaseCta?.title || `Explore ${name}`}</h3>
            <p>{showcaseCta?.subtitle || `Visit ${displayDomain} to get started.`}</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mlg-btn mlg-btn--primary"
          >
            <span>{showcaseCta?.buttonLabel || `Open ${displayDomain}`}</span>
            <span className="mlg-btn__arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    ) : null;

  const mdComponents = {
    a: ({ href, children, ...props }) => {
      const text = String(children || '');
      const isExternal = href && /^https?:\/\//i.test(href);
      const isActionCta =
        isExternal &&
        /^(🚀|try |start |get started|visit |explore |book |request |claim |launch )/i.test(
          text.trim()
        );
      if (isActionCta) {
        return (
          <span className="mlg-inline-cta-wrap">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mlg-btn mlg-btn--primary"
              {...props}
            >
              <span>{children}</span>
              <span className="mlg-btn__arrow" aria-hidden="true">→</span>
            </a>
          </span>
        );
      }
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          {...props}
        >
          {children}
        </a>
      );
    },
    table: ({ children }) => (
      <div style={{ overflowX: 'auto', width: '100%' }}>
        <table>{children}</table>
      </div>
    )
  };

  return (
    <div className="mlg-page">
      {/* Top Quick-Back + Metadata Bar */}
      <div className="mlg-topbar">
        <Link to={backLink} className="mlg-back-link">
          <span aria-hidden="true">←</span>
          <span>{backLabel}</span>
        </Link>
        <div className="mlg-meta-pills">
          <span className="mlg-pill">{category}</span>
          <span className="mlg-pill">{accessLabel}</span>
          {date && <span className="mlg-pill mlg-pill--neutral">{date}</span>}
        </div>
      </div>

      {/* Hero Card */}
      <header className="mlg-hero">
        <div className="mlg-hero__inner">
          <div className="mlg-hero__brand">
            {logo && <img src={logo} alt={`${name} logo`} className="mlg-hero__logo" />}
            <span className="mlg-hero__eyebrow">BetterAiBots Guide • {category}</span>
          </div>

          <h1 className="mlg-hero__title">{headline}</h1>
          {tagline && <p className="mlg-hero__tagline">{tagline}</p>}

          {introParagraphs.length > 0 && (
            <div className="mlg-hero__intro">
              {introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          <div className="mlg-cta-row">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mlg-btn mlg-btn--primary"
            >
              <span>{primaryCtaLabel || `Visit ${displayDomain}`}</span>
              <span className="mlg-btn__arrow" aria-hidden="true">→</span>
            </a>
            <a href={firstExploreTarget} className="mlg-btn mlg-btn--secondary">
              <span>{firstExploreLabel}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <AffiliateDisclosure className="mlg-hero__disclosure" />

          {videoGuide && (
            <div className="mlg-hero__video-wrap">
              <video
                src={videoGuide.src}
                aria-label={videoGuide.ariaLabel || `${name} video walkthrough`}
                controls
                playsInline
                preload="metadata"
                className="mlg-hero__video"
              />
            </div>
          )}

          {heroImage && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mlg-hero__media-link"
              aria-label={`Visit ${name} at ${displayDomain}`}
            >
              <img
                src={heroImage}
                alt={heroImageAlt || `${name} overview`}
                className="mlg-hero__media"
              />
              {!hideHeroBadge && (
                <span className="mlg-hero__media-badge">Visit {displayDomain} ↗</span>
              )}
            </a>
          )}
        </div>
      </header>

      {/* At-a-Glance Quick Stats */}
      {stats.length > 0 && (
        <div className="mlg-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="mlg-stat-card">
              <span className="mlg-stat-card__label">{stat.label}</span>
              <span className="mlg-stat-card__value">{stat.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Quick-Jump Section Navigation */}
      {toc.length > 0 && (
        <nav className="mlg-toc" aria-label="Guide sections">
          {toc.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="mlg-toc__link">
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Section: What Is It? */}
      {whatIs && (
        <section id="what-is" className="mlg-section">
          <div className="mlg-section__eyebrow">Overview</div>
          <h2 className="mlg-section__title">{whatIs.title}</h2>
          <div className="mlg-prose">
            {whatIs.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          {whatIs.callout && (
            <div className="mlg-callout">
              <p>{whatIs.callout}</p>
            </div>
          )}
        </section>
      )}

      {/* Section: How Does It Work? */}
      {howItWorks && (
        <section id="how-it-works" className="mlg-section">
          <div className="mlg-section__eyebrow">Experience Flow</div>
          <h2 className="mlg-section__title">{howItWorks.title}</h2>
          <div className="mlg-prose">
            {howItWorks.intro.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          {howItWorks.bullets && howItWorks.bullets.length > 0 && (
            <div className="mlg-check-grid">
              {howItWorks.bullets.map((bullet, idx) => {
                const isLastOdd =
                  howItWorks.bullets.length % 2 === 1 &&
                  idx === howItWorks.bullets.length - 1;
                return (
                  <div
                    key={idx}
                    className={`mlg-check-item${isLastOdd ? ' mlg-check-item--span' : ''}`}
                  >
                    <span className="mlg-check-icon" aria-hidden="true">✓</span>
                    <span>{bullet}</span>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mlg-prose">
            {howItWorks.closing.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Auto-structured Markdown Sections (for Paid App guides) */}
      {hasMarkdownSections &&
        markdownSections.map((sec, idx) => (
          <React.Fragment key={sec.id}>
            <section id={sec.id} className="mlg-section">
              <div className="mlg-section__eyebrow">
                Section {String(idx + 1).padStart(2, '0')}
              </div>
              <h2 className="mlg-section__title">{sec.title}</h2>
              <div className="mlg-md">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeRaw]}
                  components={mdComponents}
                >
                  {sec.markdown}
                </ReactMarkdown>
              </div>
            </section>
            {idx === Math.min(1, markdownSections.length - 1) && renderShowcaseCard()}
          </React.Fragment>
        ))}

      {/* Mid-Article Wide Showcase Banner + CTA (structured guides) */}
      {!hasMarkdownSections && renderShowcaseCard()}

      {/* Section: Key Features */}
      {features.length > 0 && (
        <section id="features" className="mlg-section">
          <div className="mlg-section__eyebrow">{featuresEyebrow}</div>
          <h2 className="mlg-section__title">{featuresTitle}</h2>
          <div className="mlg-feature-grid">
            {features.map((feat) => (
              <div
                key={feat.title}
                className={`mlg-feature-card${feat.wide ? ' mlg-feature-card--wide' : ''}`}
              >
                <div className="mlg-feature-card__header">
                  {feat.icon && (
                    <span className="mlg-feature-card__icon" aria-hidden="true">
                      {feat.icon}
                    </span>
                  )}
                  <h3 className="mlg-feature-card__title">{feat.title}</h3>
                </div>
                {feat.paragraphs &&
                  feat.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
                {feat.bullets && feat.bullets.length > 0 && (
                  <ul className="mlg-feature-bullets">
                    {feat.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
                {feat.chips && feat.chips.length > 0 && (
                  <div className="mlg-chip-list">
                    {feat.chips.map((chip) => (
                      <span key={chip} className="mlg-chip">
                        {chip}
                      </span>
                    ))}
                  </div>
                )}
                {feat.afterChips && <p>{feat.afterChips}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Section: Workflow / How Tools Work Together */}
      {workflowSection && (
        <section id={workflowSection.id || 'workflow'} className="mlg-section">
          <div className="mlg-section__eyebrow">{workflowSection.eyebrow || 'Workflow'}</div>
          <h2 className="mlg-section__title">{workflowSection.title}</h2>
          <div className="mlg-pillars">
            {workflowSection.cards.map((card) => (
              <div key={card.title} className="mlg-audience-card">
                <h3 className="mlg-audience-card__title">{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Section: Pricing Plans */}
      {pricing && (
        <section id="pricing" className="mlg-section">
          <div className="mlg-section__eyebrow">{pricing.eyebrow || 'Plans & Access'}</div>
          <h2 className="mlg-section__title">{pricing.title}</h2>
          {pricing.intro && (
            <div className="mlg-prose">
              <p>{pricing.intro}</p>
            </div>
          )}
          {pricing.plans && pricing.plans.length > 0 && (
            <div className="mlg-pricing-grid">
              {pricing.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`mlg-pricing-card${plan.featured ? ' mlg-pricing-card--featured' : ''}`}
                >
                  <h3 className="mlg-pricing-card__name">{plan.name}</h3>
                  <div className="mlg-pricing-card__price">{plan.price}</div>
                  {plan.bestFor && (
                    <div className="mlg-pricing-card__best">Best for: {plan.bestFor}</div>
                  )}
                  <p className="mlg-pricing-card__desc">{plan.highlights}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Optional Section: Getting Started Steps */}
      {steps && (
        <section id="getting-started" className="mlg-section">
          <div className="mlg-section__eyebrow">{steps.eyebrow || 'Quick Start'}</div>
          <h2 className="mlg-section__title">{steps.title}</h2>
          {steps.image && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mlg-steps-visual"
              aria-label={steps.imageAlt || `${name} step-by-step guide`}
            >
              <img src={steps.image} alt={steps.imageAlt || `${name} step-by-step guide`} />
            </a>
          )}
          <div className="mlg-steps-grid">
            {steps.items.map((step, idx) => {
              const isLastOdd =
                steps.items.length % 2 === 1 && idx === steps.items.length - 1;
              return (
                <div
                  key={step.title}
                  className={`mlg-step-card${isLastOdd ? ' mlg-step-card--span' : ''}`}
                >
                  <span className="mlg-step-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="mlg-step-body">
                    <h3>{step.title}</h3>
                    {step.description && <p>{step.description}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section: Who Is It For? */}
      {whoIsItFor && (
        <section id="who-is-it-for" className="mlg-section">
          <div className="mlg-section__eyebrow">Ideal Users</div>
          <h2 className="mlg-section__title">{whoIsItFor.title}</h2>
          <div className="mlg-prose">
            <p>{whoIsItFor.intro}</p>
          </div>
          <div className="mlg-audience-grid">
            {whoIsItFor.groups.map((group, idx) => {
              const isLastOdd =
                whoIsItFor.groups.length % 2 === 1 && idx === whoIsItFor.groups.length - 1;
              return (
                <div
                  key={group.label}
                  className={`mlg-audience-card${isLastOdd ? ' mlg-audience-card--span' : ''}`}
                >
                  <h3 className="mlg-audience-card__title">{group.label}</h3>
                  <p>{group.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section: What Makes It Different + Benefits */}
      {whatMakesDifferent && (
        <section id="why-different" className="mlg-section">
          <div className="mlg-section__eyebrow">Why It Stands Out</div>
          <h2 className="mlg-section__title">{whatMakesDifferent.title}</h2>
          <div className="mlg-prose">
            {whatMakesDifferent.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {benefits.length > 0 && (
        <section id="benefits" className="mlg-section">
          <div className="mlg-section__eyebrow">{guide.benefitsEyebrow || 'Key Outcomes'}</div>
          <h2 className="mlg-section__title">{guide.benefitsTitle || `Benefits of Using ${name}`}</h2>
          <div className="mlg-check-grid">
            {benefits.map((benefit, idx) => {
              const isLastOdd = benefits.length % 2 === 1 && idx === benefits.length - 1;
              return (
                <div
                  key={idx}
                  className={`mlg-check-item${isLastOdd ? ' mlg-check-item--span' : ''}`}
                >
                  <span className="mlg-check-icon" aria-hidden="true">✓</span>
                  <span>{benefit}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section: Human Connection Philosophy */}
      {humanConnection && (
        <section id="human-connection" className="mlg-section">
          <div className="mlg-section__eyebrow">Philosophy</div>
          <h2 className="mlg-section__title">{humanConnection.title}</h2>
          <div className="mlg-prose">
            {humanConnection.intro.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          {humanConnection.pillars && humanConnection.pillars.length > 0 && (
            <div className="mlg-pillars">
              {humanConnection.pillars.map((pillar, idx) => (
                <div key={idx} className="mlg-pillar">
                  {pillar}
                </div>
              ))}
            </div>
          )}
          <div className="mlg-prose">
            {humanConnection.closing.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Optional Section: Competitor Comparison */}
      {comparison && (
        <section id="comparison" className="mlg-section">
          <div className="mlg-section__eyebrow">{comparison.eyebrow || 'Comparison'}</div>
          <h2 className="mlg-section__title">{comparison.title}</h2>
          <div className="mlg-compare-list">
            {comparison.rows.map((row) => (
              <div key={row.competitor} className="mlg-compare-row">
                <div className="mlg-compare-row__name">{row.competitor}</div>
                <div className="mlg-compare-row__diff">{row.differentiator}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Section: Pros and Cons / Perfect For vs Not Ideal For */}
      {prosCons && (
        <section id={prosCons.id || 'pros-cons'} className="mlg-section">
          <div className="mlg-section__eyebrow">{prosCons.eyebrow || 'Honest Assessment'}</div>
          <h2 className="mlg-section__title">{prosCons.title || 'Pros and Cons'}</h2>
          <div className="mlg-proscons-grid">
            <div className="mlg-proscons-col mlg-proscons-col--pros">
              <h3>{prosCons.prosTitle || 'Pros'}</h3>
              <ul className="mlg-proscons-list">
                {prosCons.pros.map((item, idx) => (
                  <li key={idx}>
                    <span className="mlg-pro-dot" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mlg-proscons-col mlg-proscons-col--cons">
              <h3>{prosCons.consTitle || 'Cons'}</h3>
              <ul className="mlg-proscons-list">
                {prosCons.cons.map((item, idx) => (
                  <li key={idx}>
                    <span className="mlg-con-dot" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Optional Section: Frequently Asked Questions */}
      {faqs && (
        <section id="faq" className="mlg-section">
          <div className="mlg-section__eyebrow">Common Questions</div>
          <h2 className="mlg-section__title">{faqs.title || 'Frequently Asked Questions'}</h2>
          <div className="mlg-faq-list">
            {faqs.items.map((item) => (
              <div key={item.q} className="mlg-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Important Notice / Therapy Disclaimer */}
      {notice && (
        <section id="important-notes" className="mlg-notice">
          <div className="mlg-notice__header">
            <span className="mlg-notice__badge" aria-hidden="true">ℹ</span>
            <h2>{notice.title}</h2>
          </div>
          {notice.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>
      )}

      {/* Final Thoughts + Prominent Bottom CTA */}
      {finalThoughts && (
        <section className="mlg-bottom-cta">
          <div className="mlg-bottom-cta__inner">
            {logo && (
              <img src={logo} alt={`${name} logo`} className="mlg-bottom-cta__logo" />
            )}
            <h2 className="mlg-bottom-cta__title">{finalThoughts.title}</h2>
            <div className="mlg-bottom-cta__copy">
              {finalThoughts.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {finalThoughts.motto && (
              <p className="mlg-bottom-cta__motto">{finalThoughts.motto}</p>
            )}
            <div className="mlg-bottom-cta__actions">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="mlg-btn mlg-btn--primary"
              >
                <span>{finalThoughts.ctaLabel || `Visit ${displayDomain}`}</span>
                <span className="mlg-btn__arrow" aria-hidden="true">→</span>
              </a>
              <Link to={backLink} className="mlg-btn mlg-btn--secondary">
                <span>{browseMoreLabel}</span>
              </Link>
            </div>
            {disclaimer && <p className="mlg-bottom-cta__meta">{disclaimer}</p>}
          </div>
        </section>
      )}

      {/* Clean Bottom Share Buttons */}
      {shareSection && <div className="mlg-share-wrap">{shareSection}</div>}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="article-related-section">
          <h2 className="article-related-section-title">Related Articles</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px'
            }}
          >
            {relatedArticles.map((relatedArticle) => {
              const relatedCover = relatedArticle.cover || null;
              return (
                <Link
                  key={relatedArticle.id}
                  to={`/learn/${relatedArticle.id}`}
                  state={{ from: fromPage }}
                  onClick={() => window.scrollTo(0, 0)}
                  className="article-related-card"
                >
                  {relatedCover && (
                    <div className="article-related-card__img-wrap">
                      <img
                        src={relatedCover}
                        alt={relatedArticle.title}
                        style={{
                          width: '200px',
                          height: '200px',
                          maxWidth: '200px',
                          maxHeight: '200px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          transition: 'transform 0.3s ease'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <div style={{ padding: '20px' }}>
                    <h3 className="article-related-card__title">
                      {relatedArticle.title}
                    </h3>
                    {relatedArticle.preview && (
                      <p
                        className="article-related-card__preview"
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {relatedArticle.preview}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Explore more - internal links for indexing */}
      <nav className="article-explore-nav" aria-label="Explore more">
        <h2>Explore more</h2>
        <p>Discover AI tools, guides, and news on BetterAiBots.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Link to="/learn">Learn AI guides</Link>
          <span style={{ color: 'var(--text-subtle)' }}> · </span>
          <Link to="/news">News</Link>
          <span style={{ color: 'var(--text-subtle)' }}> · </span>
          <Link to="/apps">Apps</Link>
          <span style={{ color: 'var(--text-subtle)' }}> · </span>
          <Link to="/">Home</Link>
        </div>
      </nav>
    </div>
  );
}
