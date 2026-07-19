import { useState } from 'react';
import { Sparkles, Play, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = ['小说解析','人物设定','剧本生成','分镜设计','AI画面生成','视频合成'];

export default function DemoPage(){
  const [running,setRunning]=useState(false);
  const [done,setDone]=useState(0);
  function run(){
    setRunning(true); setDone(0);
    let i=0;
    const timer=setInterval(()=>{i++;setDone(i);if(i>=steps.length){clearInterval(timer);setRunning(false)}},700)
  }
  return <div className="min-h-screen p-8 bg-background">
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-3"><Sparkles/><h1 className="text-3xl font-bold">Miaoda AI 短剧生产 Demo</h1></div>
      <p className="text-muted-foreground">体验从小说到短剧的自动化生产流程。</p>
      <div className="grid md:grid-cols-3 gap-4">{steps.map((s,i)=><div key={s} className="border rounded-xl p-5"><div className="font-semibold">{i+1}. {s}</div><div className="mt-3 text-sm">{done>i?<CheckCircle2 className="inline mr-2"/>:'等待运行'}</div></div>)}</div>
      <Button onClick={run} disabled={running}><Play className="mr-2 h-4 w-4"/>{running?'AI生成中':'运行AI工作流'}</Button>
    </div>
  </div>
}
