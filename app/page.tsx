// app/page.tsx
import CounterApp from "@/components/CounterApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">블록체인 카운터 앱</h1>
      <CounterApp />
    </div>
  );
}
