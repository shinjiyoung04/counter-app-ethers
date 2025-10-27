'use client'
import { useState, useEffect } from "react";
import { counterService } from "@/lib/contract";

export default function CounterApp() {
  const [counter, setCounter] = useState<bigint>(0n);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔹 지갑 연결 함수
  const connectWallet = async () => {
    try {
      setError(null);
      setIsLoading(true);
      await counterService.connect();
      setIsConnected(true);
      await loadCounter();
    } catch (err: any) {
      if (err.code === "ACTION_REJECTED" || err.error?.code === 4001) {
        setError("사용자가 지갑 연결을 취소했습니다.");
      } else {
        setError(err instanceof Error ? err.message : "지갑 연결 실패");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 카운터 불러오기
  const loadCounter = async () => {
    try {
      const currentCounter = await counterService.getCounter();
      setCounter(currentCounter);
    } catch (err) {
      setError("카운터 불러오기 실패");
    }
  };

  // 🔹 카운터 증가
  const increment = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await counterService.incrementCounter();
      await loadCounter();
    } catch (err: any) {
      if (err.code === "ACTION_REJECTED" || err.error?.code === 4001) {
        setError("사용자가 트랜잭션 서명을 취소했습니다.");
      } else {
        setError(err instanceof Error ? err.message : "카운터 증가 실패");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 카운터 감소
  const decrement = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await counterService.decrementCounter();
      await loadCounter();
    } catch (err: any) {
      if (err.code === "ACTION_REJECTED" || err.error?.code === 4001) {
        setError("사용자가 트랜잭션 서명을 취소했습니다.");
      } else {
        setError(err instanceof Error ? err.message : "카운터 감소 실패");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 카운터 리셋
  const reset = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await counterService.resetCounter();
      await loadCounter();
    } catch (err: any) {
      if (err.code === "ACTION_REJECTED" || err.error?.code === 4001) {
        setError("사용자가 트랜잭션 서명을 취소했습니다.");
      } else {
        setError(err instanceof Error ? err.message : "카운터 리셋 실패");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 연결된 경우 자동으로 카운터 불러오기
  useEffect(() => {
    if (isConnected) loadCounter();
  }, [isConnected]);

  // 🔹 UI
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">블록체인 카운터</h1>

      {!isConnected ? (
        <div>
          <p className="text-gray-500 mb-3">MetaMask 지갑을 연결하세요.</p>
          <button
            onClick={connectWallet}
            disabled={isLoading}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            {isLoading ? "연결 중..." : "지갑 연결"}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-4xl font-bold text-blue-600">
            {counter.toString()}
          </div>

          <div className="flex justify-center gap-2">
            <button
              onClick={increment}
              disabled={isLoading}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
              +
            </button>
            <button
              onClick={decrement}
              disabled={isLoading}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
              -
            </button>
          </div>

          <button
            onClick={reset}
            disabled={isLoading}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded disabled:bg-gray-400"
          >
            리셋
          </button>
        </div>
      )}

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {isLoading && (
        <p className="text-gray-400 text-sm mt-2">트랜잭션 처리 중...</p>
      )}
    </div>
  );
}
