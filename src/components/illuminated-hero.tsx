import React from 'react';
import { cn } from '@/lib/utils';
import { ShaderAnimation } from './shader-animation';

export function IlluminatedHero({ children }: { children?: React.ReactNode }) {
	return (
		<div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', minHeight: '100vh', alignItems: 'center', overflow: 'hidden', backgroundColor: '#000', color: '#fff', fontSize: 'calc(min(1000px, 100vh) * 0.022)', paddingBottom: '4rem' }}>
			<div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '100%', pointerEvents: 'none', zIndex: 0 }}>
				<ShaderAnimation />
			</div>

			<div style={{ textAlign: 'center', fontSize: 'clamp(2rem, 5vw, 4.5rem)', fontFamily: 'var(--font-serif)', fontWeight: 400, zIndex: 10, lineHeight: 1.2, display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '15vh' }}>
				<div className="insights-badge-premium" style={{ marginBottom: '2rem' }}>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{marginRight:'8px',opacity:0.9}}>
						<path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
					</svg>
					Core Insights
				</div>
				<div>
					The more tickets you handle,
					<br />
					<span
						style={{
							position: 'relative', display: 'inline-block',
							color: '#fff',
							filter: 'url(#glow-4)',
							animation: 'onloadopacity 1s ease-out forwards'
						}}
					>
						the better you get.
					</span>
				</div>
			</div>

			<div className="canvas-mid" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: '12rem', marginInline: 'auto', maxWidth: '1200px', width: '100%', padding: '0 2rem', gap: '4rem' }}>
				<p style={{ flex: '1', maxWidth: '350px', color: '#a1a1aa', textAlign: 'left', fontWeight: 400, fontSize: '0.9rem', lineHeight: 1.6 }}>
					Go beyond surface level analytics with core suggestions based on real performance. Track call volume, resolution rate, and get custom tips to improve any KPI you choose.
				</p>
				
				<div className="canvas-features" style={{ flex: '2', display: 'flex', justifyContent: 'flex-end', marginLeft: 'auto' }}>
					<div className="c-feat" style={{ textAlign: 'left', flex: '1', minWidth: '180px', borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '0 2rem 0 2rem', display: 'flex', flexDirection: 'column' }}>
						<div style={{marginBottom:'0.6rem',opacity:0.6, fontSize: '0.8rem', color: '#fff'}}>✎</div>
						<h3 style={{ color: '#fff', fontSize: '0.85rem', marginBottom: '0.6rem', fontWeight: 700 }}>Core suggestions</h3><p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem', lineHeight: 1.6 }}>AI-generated policy updates based on real signals</p>
					</div>
					<div className="c-feat" style={{ textAlign: 'left', flex: '1', minWidth: '180px', borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '0 2rem 0 2rem', display: 'flex', flexDirection: 'column' }}>
						<div style={{marginBottom:'0.6rem',opacity:0.6, fontSize: '0.8rem', color: '#fff'}}>↗</div>
						<h3 style={{ color: '#fff', fontSize: '0.85rem', marginBottom: '0.6rem', fontWeight: 700 }}>Improve any KPI</h3><p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem', lineHeight: 1.6 }}>Set goals and continuously improve performance</p>
					</div>
					<div className="c-feat" style={{ textAlign: 'left', flex: '1', minWidth: '180px', borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '0 2rem 0 2rem', display: 'flex', flexDirection: 'column' }}>
						<div style={{marginBottom:'0.6rem',opacity:0.6, fontSize: '0.8rem', color: '#fff'}}>⚙</div>
						<h3 style={{ color: '#fff', fontSize: '0.85rem', marginBottom: '0.6rem', fontWeight: 700 }}>Actionable insights</h3><p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem', lineHeight: 1.6 }}>Implement and measure improvements instantly</p>
					</div>
				</div>
			</div>

			{children && (
				<div style={{ position: 'relative', zIndex: 10, width: '100%', marginTop: '4rem' }}>
					{children}
				</div>
			)}

			<svg
				style={{ position: 'absolute', zIndex: -1, height: 0, width: 0 }}
				width="1440px"
				height="300px"
				viewBox="0 0 1440 300"
				xmlns="http://www.w3.org/2000/svg"
			>
				<defs>
					<filter
						id="glow-4"
						colorInterpolationFilters="sRGB"
						x="-50%"
						y="-200%"
						width="200%"
						height="500%"
					>
						<feGaussianBlur
							in="SourceGraphic"
							data-target-blur="4"
							stdDeviation="4"
							result="blur4"
						/>
						<feGaussianBlur
							in="SourceGraphic"
							data-target-blur="19"
							stdDeviation="19"
							result="blur19"
						/>
						<feGaussianBlur
							in="SourceGraphic"
							data-target-blur="9"
							stdDeviation="9"
							result="blur9"
						/>
						<feGaussianBlur
							in="SourceGraphic"
							data-target-blur="30"
							stdDeviation="30"
							result="blur30"
						/>
						<feColorMatrix
							in="blur4"
							result="color-0-blur"
							type="matrix"
							values="1 0 0 0 0
                      0 0.9803921568627451 0 0 0
                      0 0 0.9647058823529412 0 0
                      0 0 0 0.8 0"
						/>
						<feOffset
							in="color-0-blur"
							result="layer-0-offsetted"
							dx="0"
							dy="0"
							data-target-offset-y="0"
						/>
						<feColorMatrix
							in="blur19"
							result="color-1-blur"
							type="matrix"
							values="0.8156862745098039 0 0 0 0
                      0 0.49411764705882355 0 0 0
                      0 0 0.2627450980392157 0 0
                      0 0 0 1 0"
						/>
						<feOffset
							in="color-1-blur"
							result="layer-1-offsetted"
							dx="0"
							dy="2"
							data-target-offset-y="2"
						/>
						<feColorMatrix
							in="blur9"
							result="color-2-blur"
							type="matrix"
							values="1 0 0 0 0
                      0 0.6666666666666666 0 0 0
                      0 0 0.36470588235294116 0 0
                      0 0 0 0.65 0"
						/>
						<feOffset
							in="color-2-blur"
							result="layer-2-offsetted"
							dx="0"
							dy="2"
							data-target-offset-y="2"
						/>
						<feColorMatrix
							in="blur30"
							result="color-3-blur"
							type="matrix"
							values="1 0 0 0 0
                      0 0.611764705882353 0 0 0
                      0 0 0.39215686274509803 0 0
                      0 0 0 1 0"
						/>
						<feOffset
							in="color-3-blur"
							result="layer-3-offsetted"
							dx="0"
							dy="2"
							data-target-offset-y="2"
						/>
						<feColorMatrix
							in="blur30"
							result="color-4-blur"
							type="matrix"
							values="0.4549019607843137 0 0 0 0
                      0 0.16470588235294117 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0"
						/>
						<feOffset
							in="color-4-blur"
							result="layer-4-offsetted"
							dx="0"
							dy="16"
							data-target-offset-y="16"
						/>
						<feColorMatrix
							in="blur30"
							result="color-5-blur"
							type="matrix"
							values="0.4235294117647059 0 0 0 0
                      0 0.19607843137254902 0 0 0
                      0 0 0.11372549019607843 0 0
                      0 0 0 1 0"
						/>
						<feOffset
							in="color-5-blur"
							result="layer-5-offsetted"
							dx="0"
							dy="64"
							data-target-offset-y="64"
						/>
						<feColorMatrix
							in="blur30"
							result="color-6-blur"
							type="matrix"
							values="0.21176470588235294 0 0 0 0
                      0 0.10980392156862745 0 0 0
                      0 0 0.07450980392156863 0 0
                      0 0 0 1 0"
						/>
						<feOffset
							in="color-6-blur"
							result="layer-6-offsetted"
							dx="0"
							dy="64"
							data-target-offset-y="64"
						/>
						<feColorMatrix
							in="blur30"
							result="color-7-blur"
							type="matrix"
							values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0.68 0"
						/>
						<feOffset
							in="color-7-blur"
							result="layer-7-offsetted"
							dx="0"
							dy="64"
							data-target-offset-y="64"
						/>
						<feMerge>
							<feMergeNode in="layer-0-offsetted" />
							<feMergeNode in="layer-1-offsetted" />
							<feMergeNode in="layer-2-offsetted" />
							<feMergeNode in="layer-3-offsetted" />
							<feMergeNode in="layer-4-offsetted" />
							<feMergeNode in="layer-5-offsetted" />
							<feMergeNode in="layer-6-offsetted" />
							<feMergeNode in="layer-7-offsetted" />
							<feMergeNode in="layer-0-offsetted" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>
			</svg>
		</div>
	);
}
