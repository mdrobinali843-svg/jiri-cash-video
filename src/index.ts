import React from 'react';
import { registerRoot, Composition, AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import { loadFont } from '@remotion/google-fonts/HindSiliguri';

const { fontFamily } = loadFont();

const Scene: React.FC<{ badge: string; title: string; highlight: string; cardTitle: string; cardDesc: string; caption: string; dark?: boolean }> = ({
  badge, title, highlight, cardTitle, cardDesc, caption, dark = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const cursorX = interpolate(frame, [15, 65], [1150, 780], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorY = interpolate(frame, [15, 65], [580, 420], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: dark ? '#08120e' : '#f4f1ea', fontFamily, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '60px 80px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: pop }}>
        <div style={{ backgroundColor: '#18181b', color: '#fff', padding: '8px 24px', borderRadius: '999px', fontSize: '24px', marginBottom: '20px' }}>🟡 {badge}</div>
        <div style={{ fontSize: '64px', fontWeight: 800, color: dark ? '#fff' : '#18181b' }}>
          {title} <span style={{ color: '#f59e0b' }}>{highlight}</span>
        </div>
      </div>

      <div style={{ width: '1150px', height: '520px', backgroundColor: dark ? '#0d1b16' : '#fff', borderRadius: '24px', border: '3px solid #d4d4d8', position: 'relative', overflow: 'hidden' }}>
        <div style={{ height: '56px', backgroundColor: dark ? '#13261f' : '#e4e4e7', display: 'flex', alignItems: 'center', padding: '0 24px', gap: '10px' }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#ef4444' }} />
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#f59e0b' }} />
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#22c55e' }} />
          <div style={{ marginLeft: '20px', color: '#71717a', fontSize: '20px' }}>https://jiricash.app</div>
        </div>
        <div style={{ padding: '60px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '20px', backgroundColor: '#10b981', color: '#fff', fontSize: '40px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>J</div>
          <div style={{ fontSize: '48px', fontWeight: 800, color: dark ? '#fff' : '#18181b', marginBottom: '12px' }}>{cardTitle}</div>
          <div style={{ fontSize: '28px', color: '#71717a', marginBottom: '30px' }}>{cardDesc}</div>
          <div style={{ backgroundColor: '#10b981', color: '#fff', padding: '16px 40px', borderRadius: '14px', fontSize: '28px', fontWeight: 700, display: 'inline-block' }}>এগিয়ে যান →</div>
        </div>
        <div style={{ position: 'absolute', left: cursorX, top: cursorY, fontSize: '48px' }}>↖️</div>
      </div>

      <div style={{ backgroundColor: '#1c1917', color: '#fff', padding: '16px 42px', borderRadius: '16px', fontSize: '34px', fontWeight: 600 }}>{caption}</div>
    </AbsoluteFill>
  );
};

const JiriCashVideo: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={150}>
      <Scene badge="প্রথম ধাপ" title="সহজ নিয়মে" highlight="Jiri Cash" cardTitle="Jiri Cash অ্যাকাউন্ট তৈরি" cardDesc="আপনার মোবাইল নম্বর ও সঠিক তথ্য দিয়ে রেজিস্ট্রেশন সম্পন্ন করুন।" caption="প্রথমে Jiri Cash অ্যাপে গিয়ে নতুন অ্যাকাউন্ট খুলুন" />
    </Sequence>
    <Sequence from={150} durationInFrames={150}>
      <Scene badge="দ্বিতীয় ধাপ" title="ব্যালেন্স যোগ" highlight="Add Money" cardTitle="দ্রুত টাকা অ্যাড করুন" cardDesc="ব্যাংক বা কার্ডের মাধ্যমে আপনার ওয়ালেটে ব্যালেন্স যুক্ত করুন।" caption="দ্বিতীয় ধাপে আপনার ওয়ালেটে ব্যালেন্স অ্যাড করুন" dark />
    </Sequence>
    <Sequence from={300} durationInFrames={150}>
      <Scene badge="তৃতীয় ধাপ" title="লেনদেন শুরু" highlight="Send & Pay" cardTitle="নিরাপদ ক্যাশ ট্রান্সফার" cardDesc="যেকোনো সময় মুহূর্তেই টাকা পাঠান ও পেমেন্ট সম্পন্ন করুন।" caption="এখন খুব সহজেই Jiri Cash দিয়ে লেনদেন করুন" />
    </Sequence>
  </AbsoluteFill>
);

const RemotionRoot: React.FC = () => (
  <Composition id="JiriCashTutorial" component={JiriCashVideo} durationInFrames={450} fps={30} width={1920} height={1080} />
);

registerRoot(RemotionRoot);
