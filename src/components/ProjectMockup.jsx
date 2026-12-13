import React from 'react';

const WindowFrame = ({ address, children }) => (
  <div className="mockup-container">
    <div className="mockup-header">
      <div className="mockup-dots">
        <div className="mockup-dot red" />
        <div className="mockup-dot yellow" />
        <div className="mockup-dot green" />
      </div>
      <div className="mockup-address">{address}</div>
      <div style={{ width: '36px' }} />
    </div>
    <div className="mockup-content">{children}</div>
  </div>
);

const ProjectMockup = ({ type }) => {
  switch (type) {
    case 'dashboard':
      return (
        <WindowFrame address="erp.dishashree.internal/modules">
          <div className="mockup-dashboard">
            <div className="mockup-sidebar">
              <div className="mockup-sidebar-item active">Customer CRUD</div>
              <div className="mockup-sidebar-item">Product SKU</div>
              <div className="mockup-sidebar-item">Design Mgmt</div>
              <div className="mockup-sidebar-item">Task Board</div>
              <div className="mockup-sidebar-item">Sales / Buy</div>
            </div>
            <div className="mockup-dash-main">
              <div className="mockup-dash-row">
                <div className="mockup-dash-card">
                  <span style={{ fontSize: '8px', color: 'var(--ink-muted)' }}>REST APIs</span>
                  <div style={{ color: 'var(--accent-terracotta)', fontWeight: 700, fontSize: '12px' }}>
                    50+ Synced
                  </div>
                </div>
                <div className="mockup-dash-card">
                  <span style={{ fontSize: '8px', color: 'var(--ink-muted)' }}>MODULES</span>
                  <div style={{ fontWeight: 700, fontSize: '12px', color: 'var(--ink-primary)' }}>
                    6 Active
                  </div>
                </div>
                <div className="mockup-dash-card">
                  <span style={{ fontSize: '8px', color: 'var(--ink-muted)' }}>ACCESS</span>
                  <div style={{ fontWeight: 700, fontSize: '12px', color: 'var(--accent-cobalt)' }}>
                    RBAC Live
                  </div>
                </div>
              </div>
              <div className="mockup-chart-container">
                <div className="mockup-chart-bars">
                  <div className="mockup-chart-bar" style={{ height: '38%' }} />
                  <div className="mockup-chart-bar" style={{ height: '62%' }} />
                  <div className="mockup-chart-bar" style={{ height: '48%' }} />
                  <div className="mockup-chart-bar" style={{ height: '84%' }} />
                  <div className="mockup-chart-bar" style={{ height: '72%' }} />
                  <div className="mockup-chart-bar" style={{ height: '94%' }} />
                </div>
              </div>
            </div>
          </div>
        </WindowFrame>
      );

    case 'silvera':
      return (
        <WindowFrame address="silvera.co.in">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', height: '100%' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '8px',
                borderBottom: '1px solid var(--rule-hairline)',
              }}
            >
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}>
                  SILVERA • .999 Pure Silver
                </div>
                <div style={{ fontSize: '8.5px', color: 'var(--ink-muted)' }}>
                  Auspera India Pvt Ltd • Certified Bullion
                </div>
              </div>
              <span
                style={{
                  padding: '3px 8px',
                  borderRadius: '999px',
                  background: 'var(--accent-terracotta-soft)',
                  color: 'var(--accent-terracotta)',
                  fontSize: '8px',
                  fontWeight: 600,
                }}
              >
                LIVE STORE
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', flex: 1 }}>
              {[
                { name: 'Silver Bar 100g', purity: '.999 Fine' },
                { name: 'Laxmi Coin 10g', purity: 'Certified' },
                { name: 'Custom Minting', purity: 'Bespoke' },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--rule-hairline)',
                    borderRadius: '6px',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      height: '44px',
                      borderRadius: '4px',
                      background: 'linear-gradient(135deg, #e5e7eb, #f8fafc, #cbd5e1)',
                      border: '1px solid rgba(20,20,19,0.08)',
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '9px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '8px', color: 'var(--accent-terracotta)' }}>
                      {item.purity}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </WindowFrame>
      );

    case 'matrimonial':
      return (
        <WindowFrame address="matrimonial-ui.euphoriagenx.prod">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '12px', height: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
              <span style={{ fontSize: '9px', color: 'var(--accent-terracotta)', fontWeight: 700, letterSpacing: '0.08em' }}>
                FIGMA + PSD TO HTML
              </span>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}>
                Pixel-Accurate Responsive Build
              </div>
              <div style={{ fontSize: '9.5px', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                Cross-browser layouts integrated with live PHP backend routes.
              </div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                <span style={{ padding: '3px 8px', background: 'var(--ink-primary)', color: '#fff', borderRadius: '3px', fontSize: '8px' }}>
                  HTML5
                </span>
                <span style={{ padding: '3px 8px', border: '1px solid var(--rule-hairline)', borderRadius: '3px', fontSize: '8px', color: 'var(--ink-primary)' }}>
                  CSS3
                </span>
              </div>
            </div>
            <div
              style={{
                background: 'var(--bg-paper)',
                border: '1px solid var(--rule-hairline)',
                borderRadius: '6px',
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  height: '42px',
                  borderRadius: '4px',
                  background: 'linear-gradient(135deg, rgba(194,65,12,0.16), rgba(30,64,175,0.12))',
                }}
              />
              <div style={{ height: '8px', width: '75%', background: 'rgba(20,20,19,0.14)', borderRadius: '2px' }} />
              <div style={{ height: '8px', width: '55%', background: 'rgba(20,20,19,0.08)', borderRadius: '2px' }} />
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ flex: 1, height: '16px', background: 'rgba(20,20,19,0.06)', borderRadius: '2px' }} />
                <div style={{ flex: 1, height: '16px', background: 'rgba(194,65,12,0.18)', borderRadius: '2px' }} />
              </div>
            </div>
          </div>
        </WindowFrame>
      );

    case 'design_mockup':
      return (
        <WindowFrame address="figma.com/file/arijit-ui-system">
          <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr 64px', height: '100%', gap: '8px' }}>
            <div style={{ borderRight: '1px solid var(--rule-hairline)', paddingRight: '6px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '8px' }}>
              <span style={{ color: 'var(--accent-cobalt)', fontWeight: 700 }}>Layers</span>
              <div># Hero</div>
              <div>■ Grid</div>
              <div>T Heading</div>
              <div>● CTA</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div
                style={{
                  width: '104px',
                  height: '58px',
                  border: '1px solid var(--accent-terracotta)',
                  background: 'var(--accent-terracotta-soft)',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: '9px', color: 'var(--accent-terracotta)', fontWeight: 600 }}>
                  UI Frame
                </span>
              </div>
            </div>
            <div style={{ borderLeft: '1px solid var(--rule-hairline)', paddingLeft: '6px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '8px' }}>
              <span style={{ color: 'var(--accent-terracotta)', fontWeight: 700 }}>Specs</span>
              <div>W: 1440</div>
              <div>H: 900</div>
              <div>Gap: 24</div>
              <div>Grid: 12</div>
            </div>
          </div>
        </WindowFrame>
      );

    default:
      return (
        <WindowFrame address="devarijit.netlify.app">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--ink-secondary)' }}>
            Interactive Application Preview
          </div>
        </WindowFrame>
      );
  }
};

export default ProjectMockup;
