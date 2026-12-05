/**
 * Keyframes used by the city template. Rendered once by <MetaAdsCityTemplate />.
 * No tailwind.config changes needed.
 */
export default function MetaCityStyles() {
  return (
    <style>{`
      @keyframes mc-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
      @keyframes mc-ping  { 0% { transform: scale(1); opacity: .55 } 100% { transform: scale(2.6); opacity: 0 } }
      @keyframes mc-flow  { from { background-position: 0 0 } to { background-position: 0 40px } }
      @keyframes mc-flow-x{ from { background-position: 0 0 } to { background-position: 40px 0 } }
      @keyframes mc-draw  { from { stroke-dashoffset: 400 } to { stroke-dashoffset: 0 } }
      @keyframes mc-rise  { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
      .mc-float   { animation: mc-float 6s ease-in-out infinite }
      .mc-float-2 { animation: mc-float 7.5s ease-in-out -2s infinite }
      .mc-ping    { animation: mc-ping 2.2s cubic-bezier(0,0,.2,1) infinite }
      .mc-draw    { stroke-dasharray: 400; animation: mc-draw 2.4s ease-out .4s both }
      .mc-rise    { animation: mc-rise .5s ease-out both }
      .mc-flow-y  { background-image: linear-gradient(to bottom, rgba(59,130,246,.9) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: mc-flow 1.6s linear infinite }
      .mc-flow-x  { background-image: linear-gradient(to right, rgba(59,130,246,.9) 0 8px, transparent 8px 20px); background-size: 40px 2px; animation: mc-flow-x 1.6s linear infinite }
      .mc-grid-bg {
        background-image:
          linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px);
        background-size: 56px 56px;
        -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 100%);
                mask-image: radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 100%);
      }
      .mc-dots-light {
        background-image: radial-gradient(rgba(8,8,12,.08) 1px, transparent 1px);
        background-size: 22px 22px;
      }
      .mc-scroll-hide { scrollbar-width: none }
      .mc-scroll-hide::-webkit-scrollbar { display: none }
      @media (prefers-reduced-motion: reduce) {
        .mc-float,.mc-float-2,.mc-ping,.mc-draw,.mc-rise,.mc-flow-y,.mc-flow-x { animation: none !important }
        .mc-draw { stroke-dashoffset: 0 }
      }
    `}</style>
  );
}
