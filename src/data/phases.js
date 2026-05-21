export const phases = [
  {
    id: 1,
    label: "Phase 1",
    title: "Chain-Level Scanning",
    subtitle: "Find activity before it trends",
    color: "#00FFA3",
    icon: "SCAN",
    chains: {
      solana: {
        tools: [
          { name: "Dexscreener", url: "https://dexscreener.com/solana", action: "Filter: Age < 24h, Volume > $50K, Txns > 500", badge: "FREE" },
          { name: "Birdeye", url: "https://birdeye.so", action: "Sort by Trending — catches momentum before Dexscreener picks it up", badge: "FREE" },
          { name: "Pump.fun", url: "https://pump.fun", action: "Watch graduation queue — tokens about to hit Raydium liquidity", badge: "FREE" },
          { name: "Solscan", url: "https://solscan.io", action: "Watch new token mints + early holder wallet clusters forming", badge: "FREE" },
        ],
        tip: "Pump.fun graduates at ~$69K MC are the earliest Raydium listings. Most 10-100x plays happen within the first 2 hours post-graduation. Set alerts on Birdeye for new Raydium pairs crossing $20K volume.",
      },
      bnb: {
        tools: [
          { name: "Dexscreener BNB", url: "https://dexscreener.com/bsc", action: "Filter: Age < 48h, Liq > $30K, Vol/Liq ratio > 3x", badge: "FREE" },
          { name: "PancakeSwap Info", url: "https://pancakeswap.finance/info", action: "New pairs tab sorted by creation time, filter by volume spike", badge: "FREE" },
          { name: "BSCScan", url: "https://bscscan.com", action: "Token tracker — sort newest verified contracts, watch fast tx growth", badge: "FREE" },
          { name: "Four.meme", url: "https://four.meme", action: "BNB's Pump.fun equivalent — catch pre-graduation meme coins early", badge: "FREE" },
        ],
        tip: "BSC projects often recycle Ethereum narratives 2-4 weeks later. Watch what is trending on ETH now and find BSC equivalents that have not launched yet. Gas is cheap so entries are easier to accumulate.",
      },
    },
  },
  {
    id: 2,
    label: "Phase 2",
    title: "Contract Safety Check",
    subtitle: "Eliminate rugs before they happen",
    color: "#FF6B35",
    icon: "SAFE",
    chains: {
      solana: {
        tools: [
          { name: "RugCheck.xyz", url: "https://rugcheck.xyz", action: "Paste CA to get a rating — verify mint authority status immediately", badge: "FREE" },
          { name: "Bubblemaps", url: "https://bubblemaps.io/sol", action: "Visualize holder concentration — avoid if top 5 wallets hold > 40%", badge: "FREE" },
          { name: "SolanaFM", url: "https://solana.fm", action: "Trace dev wallet history — serial ruggers always leave a pattern trail", badge: "FREE" },
        ],
        tip: "On Solana: Mint authority revoked AND freeze authority disabled are two mandatory green flags. Both must be present. RugCheck auto-scans both in one shot — start there.",
      },
      bnb: {
        tools: [
          { name: "TokenSniffer", url: "https://tokensniffer.com", action: "Auto-audit: honeypot check, tax analysis, ownership renounced status", badge: "FREE" },
          { name: "Honeypot.is", url: "https://honeypot.is", action: "Simulate buy AND sell — confirms token is actually sellable before entry", badge: "FREE" },
          { name: "Bubblemaps BSC", url: "https://bubblemaps.io/bsc", action: "Check wallet clusters — connected wallets signal coordinated dump risk", badge: "FREE" },
          { name: "BSCScan Contract", url: "https://bscscan.com", action: "Verify contract is open source, ownership renounced, LP locked", badge: "FREE" },
        ],
        tip: "Always simulate a sell on Honeypot.is BEFORE buying on BSC. Honeypots are the number one BSC rug vector. Takes 10 seconds and has saved countless positions.",
      },
    },
  },
  {
    id: 3,
    label: "Phase 3",
    title: "Narrative & Community",
    subtitle: "Is the story sticky enough to spread?",
    color: "#A78BFA",
    icon: "NARR",
    chains: {
      solana: {
        tools: [
          { name: "Twitter/X Search", url: "https://x.com/search", action: "Search $TICKER — assess organic vs bot engagement ratio in replies", badge: "FREE" },
          { name: "TGStat", url: "https://tgstat.com", action: "Check Telegram member growth rate plus message frequency health", badge: "FREE" },
          { name: "LunarCrush", url: "https://lunarcrush.com", action: "Social volume spike detection — often fires 2-6h before price pumps", badge: "FREEMIUM" },
        ],
        tip: "The best Solana gems have genuine meme energy or a unique narrative nobody has done yet this cycle. Generic dog coins need a strong cultural hook to sustain beyond the initial pump.",
      },
      bnb: {
        tools: [
          { name: "Twitter/X Search", url: "https://x.com/search", action: "Filter past 24h — look for KOL mentions before they start trending", badge: "FREE" },
          { name: "Arkham Intelligence", url: "https://platform.arkhamintelligence.com", action: "Track known BSC alpha wallets — front-run their community sharing", badge: "FREE" },
          { name: "CoinMarketCap Trending", url: "https://coinmarketcap.com/trending-cryptocurrencies", action: "If it appears here, you are likely late — use as lagging confirmation only", badge: "FREE" },
        ],
        tip: "BSC moves on KOL momentum. Track 2-3 credible BSC influencer wallets on Arkham. Their on-chain activity often precedes public posts by hours.",
      },
    },
  },
  {
    id: 4,
    label: "Phase 4",
    title: "Smart Money Tracking",
    subtitle: "Follow profitable wallets, not noise",
    color: "#38BDF8",
    icon: "SMRT",
    chains: {
      solana: {
        tools: [
          { name: "Cielo Finance", url: "https://cielo.finance", action: "Free wallet tracker — curate 10-15 profitable Solana wallets to follow", badge: "FREE" },
          { name: "Nansen", url: "https://nansen.ai", action: "Smart Money filter on Solana — who is quietly accumulating right now?", badge: "PAID" },
          { name: "Step Finance", url: "https://step.finance", action: "Portfolio dashboard — inspect what tracked wallets are currently holding", badge: "FREE" },
        ],
        tip: "Build a list of 10 consistently profitable Solana wallets. When 3+ of them buy the same token within 12 hours, that is a high-conviction signal. Cielo lets you do this for free.",
      },
      bnb: {
        tools: [
          { name: "Arkham Intelligence", url: "https://platform.arkhamintelligence.com", action: "Label known BSC whale wallets — track their multi-tranche accumulation", badge: "FREE" },
          { name: "Nansen BSC", url: "https://nansen.ai", action: "Filter Smart Money on BSC chain — recent buys in past 24-48h", badge: "PAID" },
          { name: "DeBank", url: "https://debank.com", action: "Track any wallet's full BSC portfolio and history — free and comprehensive", badge: "FREE" },
        ],
        tip: "BSC whales accumulate over 3-5 days before a pump. Look for wallets buying in multiple small tranches across different blocks — that is intentional accumulation, not FOMO.",
      },
    },
  },
  {
    id: 5,
    label: "Phase 5",
    title: "OI & Macro Context",
    subtitle: "Never trade against the macro tide",
    color: "#F0B90B",
    icon: "MACRO",
    chains: {
      solana: {
        tools: [
          { name: "Coinglass OI", url: "https://coinglass.com", action: "Check BTC/SOL OI trend — rising OI with rising price signals real conviction", badge: "FREE" },
          { name: "Coinglass Funding", url: "https://coinglass.com/FundingRate", action: "Funding rates near 0 or negative create good long entry environments", badge: "FREE" },
          { name: "CryptoQuant", url: "https://cryptoquant.com", action: "BTC macro metrics — Exchange netflow, miner activity, reserve risk", badge: "FREEMIUM" },
        ],
        tip: "Never load heavy into altcoin gems when BTC funding is extremely positive above 0.1% and OI is spiking. That is an overheated market ripe for a flush. Wait for reset first.",
      },
      bnb: {
        tools: [
          { name: "Coinglass BNB", url: "https://coinglass.com", action: "BNB perpetual OI confirms the risk-on environment for BSC gem plays", badge: "FREE" },
          { name: "Coinglass Liquidations", url: "https://coinglass.com/LiquidationData", action: "Large liquidation events create volatility spikes that open gem entry windows", badge: "FREE" },
          { name: "CryptoQuant BTC", url: "https://cryptoquant.com", action: "BTC on-chain health check — confirms macro support before BSC plays", badge: "FREEMIUM" },
        ],
        tip: "BSC gems are highly correlated to BNB price action. Check BNB OI trend first. If BNB is in a declining OI downtrend, even good gems will underperform. Wait for OI stabilization.",
      },
    },
  },
  {
    id: 6,
    label: "Phase 6",
    title: "Entry & Risk Management",
    subtitle: "Size right. Exit planned before you buy.",
    color: "#EF4444",
    icon: "RISK",
    chains: {
      solana: {
        tools: [
          { name: "Jupiter Aggregator", url: "https://jup.ag", action: "Better pricing on larger buys vs direct Raydium — always check Jupiter first", badge: "FREE" },
          { name: "Raydium", url: "https://raydium.io", action: "Check pool depth — avoid tokens with less than $20K liquidity due to slippage", badge: "FREE" },
          { name: "Birdeye Alerts", url: "https://birdeye.so", action: "Set TP1/TP2/TP3 price alerts on Birdeye immediately after your entry", badge: "FREE" },
        ],
        tip: "Solana plays: risk only 1-3% of portfolio per gem. Take 50% profit at 3-5x, let rest ride to potential 10x. Speed is Solana's edge — set TP alerts the moment you buy. Never chase entries after 2x.",
      },
      bnb: {
        tools: [
          { name: "PancakeSwap", url: "https://pancakeswap.finance", action: "Set slippage 10-20% for new launches, 5% for established tokens", badge: "FREE" },
          { name: "Dexscreener Alerts", url: "https://dexscreener.com", action: "Set TP1 through TP4 price alerts immediately after entering the trade", badge: "FREE" },
          { name: "Coinglass", url: "https://coinglass.com", action: "Monitor OI during the trade — OI dropping while price rises is a warning sign", badge: "FREE" },
        ],
        tip: "BSC plays move slower with larger communities and longer pump cycles. Scale in 2-3 tranches over 24-48h if conviction is high. Gas is cheap so multiple entries are viable. Always verify CA from official source before buying.",
      },
    },
  },
];

export const redFlags = [
  "Anonymous team claiming VC-backed with no verifiable investors",
  "Top 10 wallets hold > 50% of total token supply",
  "Mint authority NOT revoked on Solana",
  "Contract ownership not renounced on BSC",
  "Fails honeypot simulation — cannot simulate a sell",
  "Telegram has more bots than organic human messages",
  "Twitter engagement is 99% replies from accounts under 7 days old",
  "Liquidity locked less than 6 months or not locked at all",
  "Dev wallet still holds > 10% of circulating supply",
  "Copy-paste whitepaper or website cloned from another project",
  "Buy or sell tax exceeds 10% either direction",
  "Contract has hidden owner functions or proxy upgrade capabilities",
];

export const greenFlags = [
  "Liquidity locked > 12 months on Unicrypt or Team Finance",
  "Mint authority revoked AND freeze authority disabled (Solana)",
  "Organic Twitter growth with real debates, memes, and community culture",
  "Smart money wallets quietly accumulating (Nansen or Cielo confirmed)",
  "Unique narrative not yet played out this cycle",
  "Bubblemaps shows distributed holders with no obvious wallet clusters",
  "Dev wallet visible, small allocation under 5%, zero sells recorded",
  "Community forming authentically before any major exchange listing",
  "Contract verified and fully open source on block explorer",
  "Volume to Liquidity ratio > 3x in first 24 hours of trading",
  "Buy and sell tax at or below 5% both ways",
  "Multiple independent audit passes or RugCheck score rated Good",
];

export const quickChecklist = [
  { id: "scan", label: "Scanned chain for new pairs (age < 48h, vol/liq > 3x)" },
  { id: "rug", label: "RugCheck / TokenSniffer passed with no critical issues" },
  { id: "honeypot", label: "Honeypot simulation confirmed token is sellable (BSC)" },
  { id: "mint", label: "Mint authority revoked and freeze disabled (Solana)" },
  { id: "liq", label: "Liquidity locked more than 6 months confirmed" },
  { id: "supply", label: "Top 10 wallets hold less than 40% supply (Bubblemaps)" },
  { id: "narrative", label: "Unique narrative identified — not a tired copycat play" },
  { id: "community", label: "Organic community activity verified on Twitter and Telegram" },
  { id: "smartmoney", label: "At least 1 smart money wallet found in top holders" },
  { id: "oi", label: "Macro OI environment supports risk-on altcoin plays" },
  { id: "size", label: "Position sized at 1-3% max of total portfolio capital" },
  { id: "tp", label: "TP1, TP2, TP3 price alerts set immediately after entry" },
];
