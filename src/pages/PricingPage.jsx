import { useI18n } from '../i18n/I18nProvider'

export function PricingPage() {
  const { t } = useI18n()

  return (
    <>
      <div className="mesh-bg" aria-hidden="true">
        <div className="mesh-gradient mesh-gradient-1"></div>
        <div className="mesh-gradient mesh-gradient-2"></div>
        <div className="mesh-gradient mesh-gradient-3"></div>
      </div>
      <div className="container">
      <section className="hero" style={{ padding: '80px 0 40px' }}>
        <h1>{t('pricing_title')}</h1>
        <p>{t('pricing_subtitle')}</p>
      </section>

      <section className="pricing-grid">
        <div className="pricing-card">
          <h3>{t('plan_free')}</h3>
          <div className="price">{t('price_free')} <span>{t('price_per_month')}</span></div>
          <ul>
            <li>{t('free_f1')}</li>
            <li>{t('free_f2')}</li>
            <li>{t('free_f3')}</li>
            <li>{t('free_f4')}</li>
          </ul>
          <a href="/download" className="cta-button secondary" style={{ width: '100%', justifyContent: 'center' }}>
            {t('btn_start')}
          </a>
        </div>

        <div className="pricing-card featured">
          <h3>{t('plan_pro')}</h3>
          <div className="price">{t('price_pro')} <span>{t('price_per_month')}</span></div>
          <ul>
            <li>{t('pro_f1')}</li>
            <li>{t('pro_f2')}</li>
            <li>{t('pro_f3')}</li>
            <li>{t('pro_f4')}</li>
          </ul>
          <a href="/download" className="cta-button" style={{ width: '100%', justifyContent: 'center' }}>
            {t('btn_subscribe')}
          </a>
        </div>

        <div className="pricing-card">
          <h3>{t('plan_enterprise')}</h3>
          <div className="price">{t('price_custom')}</div>
          <ul>
            <li>{t('ent_f1')}</li>
            <li>{t('ent_f2')}</li>
            <li>{t('ent_f3')}</li>
            <li>{t('ent_f4')}</li>
          </ul>
          <a href="mailto:contact@ivy.dev" className="cta-button secondary" style={{ width: '100%', justifyContent: 'center' }}>
            {t('btn_contact')}
          </a>
        </div>
      </section>

      <section className="comparison-section">
        <h2>{t('comparison_title')}</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>{t('col_feature')}</th>
              <th>{t('col_free')}</th>
              <th>{t('col_pro')}</th>
              <th>{t('col_enterprise')}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>{t('row_terminal')}</td><td>✓</td><td>✓</td><td>✓</td></tr>
            <tr><td>{t('row_tools')}</td><td>✓</td><td>✓</td><td>✓</td></tr>
            <tr><td>{t('row_skills')}</td><td>—</td><td>✓</td><td>✓</td></tr>
            <tr><td>{t('row_priority')}</td><td>—</td><td>✓</td><td>✓</td></tr>
            <tr><td>{t('row_support')}</td><td>—</td><td>✓</td><td>✓</td></tr>
            <tr><td>{t('row_deploy')}</td><td>—</td><td>—</td><td>✓</td></tr>
            <tr><td>{t('row_custom')}</td><td>—</td><td>—</td><td>✓</td></tr>
            <tr><td>{t('row_sla')}</td><td>—</td><td>—</td><td>✓</td></tr>
          </tbody>
        </table>

        <div className="comparison-footer">
          <p className="comparison-tip">{t('comparison_tip')}</p>
          <div className="comparison-ctas">
            <a href="/download" className="cta-button secondary">{t('btn_start_free')}</a>
            <a href="/download" className="cta-button featured">{t('btn_go_pro')}</a>
            <a href="mailto:contact@ivy.dev" className="cta-button secondary">{t('btn_contact_us')}</a>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}