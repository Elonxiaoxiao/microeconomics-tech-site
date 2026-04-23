const modules = [
  {
    id: "01",
    title: "需求与供给",
    desc: "把市场看成一套实时传感网络：价格是信号，数量是响应，均衡是系统暂时收敛的坐标。",
    stat: "P* / Q*",
  },
  {
    id: "02",
    title: "消费者选择",
    desc: "预算线定义边界，效用曲线表达偏好。最优点来自约束与欲望之间的精密相切。",
    stat: "MUx/Px = MUy/Py",
  },
  {
    id: "03",
    title: "企业与成本",
    desc: "从边际成本到规模经济，企业像一台优化引擎，在产量、技术与资源价格之间寻找最低成本路径。",
    stat: "MC = MR",
  },
  {
    id: "04",
    title: "市场结构",
    desc: "完全竞争、垄断、寡头与垄断竞争，是不同规则下的策略空间，决定价格权力与创新激励。",
    stat: "4 Models",
  },
];

const timeline = [
  "稀缺性",
  "机会成本",
  "边际分析",
  "激励机制",
  "市场均衡",
  "效率与福利",
];

const cards = [
  "价格上升通常压低需求量，却可能鼓励供给扩张。",
  "边际收益递减解释了为什么“更多”不总是“更好”。",
  "外部性让私人决策与社会最优之间出现偏差。",
  "信息不对称会改变交易、信任与合约设计。",
];

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="heroGrid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <nav className="nav" aria-label="主导航">
          <strong>MicroEco Lab</strong>
          <div>
            <a href="#map">概念星图</a>
            <a href="#models">模型舱</a>
            <a href="#welfare">福利分析</a>
          </div>
        </nav>
        <div className="heroContent">
          <p className="eyebrow">Microeconomics / Signal System</p>
          <h1>微观经济学星图</h1>
          <p className="lede">
            用科技仪表盘的方式理解个体选择、市场价格、企业决策与社会福利。
            每一个模型都是观察现实经济行为的一枚高精度镜头。
          </p>
          <div className="heroActions">
            <a className="primary" href="#map">启动探索</a>
            <a className="secondary" href="#models">查看核心模型</a>
          </div>
        </div>
        <div className="orbital" aria-label="供需均衡动态图形">
          <div className="marketPanel">
            <div className="panelTop">
              <span>Market Pulse</span>
              <b>Equilibrium</b>
            </div>
            <div className="chart">
              <i className="demand" />
              <i className="supply" />
              <em />
            </div>
            <div className="ticks">
              <span>Price</span>
              <span>Quantity</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="微观经济学关键词">
        {timeline.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      <section className="section" id="map">
        <div className="sectionHead">
          <p className="eyebrow">Core Map</p>
          <h2>从个人选择到市场秩序</h2>
          <p>
            微观经济学研究个体如何在约束下做选择，以及这些选择如何汇聚成价格、
            交易、竞争和福利结果。
          </p>
        </div>
        <div className="moduleGrid">
          {modules.map((module) => (
            <article className="module" key={module.id}>
              <div className="moduleTop">
                <span>{module.id}</span>
                <b>{module.stat}</b>
              </div>
              <h3>{module.title}</h3>
              <p>{module.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split" id="models">
        <div>
          <p className="eyebrow">Decision Engine</p>
          <h2>边际思维是核心算法</h2>
          <p>
            经济主体不会一次性解决全部世界，而是在下一单位的收益与成本之间做比较。
            当边际收益等于边际成本，行动就抵达一个可解释的临界点。
          </p>
        </div>
        <div className="console">
          <div className="consoleBar">
            <span />
            <span />
            <span />
          </div>
          <pre>{`while (benefit_next > cost_next) {
  choose_more();
}
optimum = benefit_next === cost_next;`}</pre>
        </div>
      </section>

      <section className="insights" id="welfare">
        {cards.map((card, index) => (
          <article key={card}>
            <span>0{index + 1}</span>
            <p>{card}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
