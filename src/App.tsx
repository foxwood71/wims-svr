// src/App.tsx

import React from "react";
import { useAuth } from "./hooks/useAuth";
import { useBridgeWebSocket } from "./hooks/useBridgeWebSocket";
import { PairingModal } from "./components/PairingModal";
import { PrinterCard } from "./components/PrinterCard";
import { ScannerCard } from "./components/ScannerCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const App: React.FC = () => {
  const {
    sessionToken,
    isAuthenticated,
    isAuthenticating,
    needsPairing,
    pairingError,
    startPairing,
    submitPairingCode,
    logout,
  } = useAuth();

  const { lastMessage, isConnected } = useBridgeWebSocket(sessionToken);

  if (isAuthenticating) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        인증 정보 확인 중...
      </div>
    );
  }

  if (needsPairing || !isAuthenticated) {
    return (
      <PairingModal
        onStartPairing={startPairing}
        onSubmitCode={submitPairingCode}
        error={pairingError}
      />
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-slate-100 p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              React 로컬 브릿지
            </h1>
            <p className="text-sm text-gray-600">
              FastAPI 브릿지 앱과 안전하게 통신합니다.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant={isConnected ? "default" : "destructive"}>
              웹소켓: {isConnected ? "연결됨" : "끊김"}
            </Badge>
            <Button variant="outline" size="sm" onClick={logout}>
              연결 해제
            </Button>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sessionToken && (
            <>
              <PrinterCard sessionToken={sessionToken} />
              <ScannerCard
                sessionToken={sessionToken}
                lastMessage={lastMessage}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
