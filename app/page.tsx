import Link from "next/link";

export default function HomePage() {
  return (
    <div className="wealth-snap-shell">
      <section id="wealth-1" className="wealth-section wealth-hero">
        <div className="motion-orb orb-one" />
        <div className="motion-orb orb-two" />
        <div className="motion-grid" />
        <div className="wealth-content hero-centered">
          <p className="wealth-kicker">FREEDOM ASCENT · 自由跃迁</p>
          <h1>
            <span className="gradient-text warm">Build wealth.</span>
            <br />
            <span className="gradient-text">Buy back your life.</span>
          </h1>
          <p className="wealth-lead">
            财富不是终点。它是你重新拿回时间、选择、尊严和人生方向的权利。
          </p>
          <div className="wealth-actions">
            <Link href="#wealth-2" className="wealth-button primary">
              自由之路
            </Link>
            <Link href="/compare" className="wealth-button secondary">
              传奇交易员
            </Link>
          </div>
          <p className="wealth-disclosure">部分链接可能为合作返佣链接。本站内容不构成投资建议、收益承诺或交易建议。</p>
        </div>
        <div className="wealth-stage" aria-hidden="true">
          <div className="floating-glass-card card-alpha">
            <span>Life Capital</span>
            <strong>时间主权</strong>
            <p>把收入从单一工作中解耦。</p>
          </div>
          <div className="floating-glass-card card-beta">
            <span>Opportunity Map</span>
            <strong>机会雷达</strong>
            <p>交易所、链上世界、信息流。</p>
          </div>
          <div className="floating-glass-card card-gamma">
            <span>Risk First</span>
            <strong>清醒入场</strong>
            <p>不追神话，只建立系统。</p>
          </div>
        </div>
      </section>

      <section id="wealth-2" className="wealth-section">
        <div className="motion-orb orb-three" />
        <div className="wealth-content narrow">
          <p className="wealth-kicker">01 · TIME IS THE REAL ASSET</p>
          <h2>
            你真正想要的不是更多数字，
            <span className="gradient-text">而是更多人生选择。</span>
          </h2>
          <p className="wealth-lead">
            不再为了账单牺牲健康，不再为了安全感放弃热爱，不再让时间被动出售。财富自由的核心，是把人生从“必须”里解放出来。
          </p>
          <div className="wealth-actions centered-actions">
            <Link href="/exchanges" className="wealth-button primary">
              新人注册
            </Link>
            <Link href="/beginners" className="wealth-button secondary">
              认识加密货币
            </Link>
          </div>
        </div>
      </section>

      <section id="wealth-3" className="wealth-section dark-panel">
        <div className="wealth-content">
          <p className="wealth-kicker">02 · BUILD YOUR FREEDOM STACK</p>
          <h2>
            不靠冲动翻身，
            <span className="gradient-text">靠系统复利。</span>
          </h2>
          <p className="wealth-lead">
            信息、工具、资产、风险边界和执行节奏，组合起来才是你的自由系统。我们把加密世界里复杂的入口，压缩成更清晰的行动地图。
          </p>
          <div className="wealth-actions centered-actions">
            <Link href="/learn" className="wealth-button primary">
              知识快讯
            </Link>
            <Link href="/advanced" className="wealth-button secondary">
              交易知识
            </Link>
          </div>
        </div>
      </section>

      <section id="wealth-4" className="wealth-section">
        <div className="motion-orb orb-four" />
        <div className="wealth-content narrow">
          <p className="wealth-kicker">03 · OPPORTUNITY WITHOUT ILLUSION</p>
          <h2>
            看见机会，
            <span className="gradient-text warm">但不向幻觉投降。</span>
          </h2>
          <p className="wealth-lead">
            交易所返佣、链上工具、快讯和自动推送，都只是工具。真正重要的是：你能否用清醒的规则，过滤噪音，保护本金，持续前进。
          </p>
        </div>
        <div className="exchange-stage">
          {[
            ["OKX", "待核验返佣入口", "适合探索现货、合约与 Web3 钱包"],
            ["Binance", "待配置活动规则", "适合关注资产范围与全球流动性"],
            ["Bybit", "待确认地区限制", "适合进阶用户比较衍生品工具"]
          ].map(([name, status, desc]) => (
            <div key={name} className="exchange-spotlight">
              <span>{status}</span>
              <strong>{name}</strong>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <div className="wealth-actions compact">
          <Link href="/exchanges" className="wealth-button primary">
            查看返佣入口
          </Link>
          <Link href="/compare" className="wealth-button secondary">
            比较交易所
          </Link>
        </div>
      </section>

      <section id="wealth-5" className="wealth-section final-panel">
        <div className="wealth-content">
          <p className="wealth-kicker">04 · YOUR LIFE, ON YOUR TERMS</p>
          <h2>
            自由不是逃离世界，
            <span className="gradient-text">是有能力选择如何参与世界。</span>
          </h2>
          <p className="wealth-lead">
            Freedom Ascent 会继续扩展内容、快讯、Telegram Bot 和轻量 CMS。现在这一版先把愿景立起来：财富为人生服务，而不是人生为财富燃烧。
          </p>
          <div className="wealth-actions">
            <Link href="/learn" className="wealth-button primary">
              进入自由地图
            </Link>
            <Link href="/affiliate-disclosure" className="wealth-button secondary">
              查看透明披露
            </Link>
          </div>
        </div>
        <div className="cms-preview" aria-hidden="true">
          <div className="cms-row head"><span>Freedom CMS</span><b>Live soon</b></div>
          <div className="cms-row"><span>文章与观点</span><b>Published</b></div>
          <div className="cms-row"><span>交易所返佣</span><b>Review</b></div>
          <div className="cms-row"><span>术语与 FAQ</span><b>Draft</b></div>
          <div className="cms-row"><span>快讯与 Bot</span><b>Next</b></div>
        </div>
      </section>
    </div>
  );
}
