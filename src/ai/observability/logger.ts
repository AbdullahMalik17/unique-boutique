/**
 * AI Observability & Performance Tracing Logger
 */

export interface AILogEvent {
  timestamp: string;
  agentName: string;
  provider: string;
  model: string;
  latencyMs: number;
  success: boolean;
  toolCallsCount?: number;
  promptTokens?: number;
  completionTokens?: number;
  fallbackTriggered?: boolean;
  error?: string;
}

class AIObservabilityLogger {
  private logs: AILogEvent[] = [];
  private maxLogs: number = 200;

  /**
   * Log an AI execution event safely without exposing API keys or secrets
   */
  logEvent(event: Omit<AILogEvent, 'timestamp'>) {
    const fullEvent: AILogEvent = {
      ...event,
      timestamp: new Date().toISOString(),
    };

    this.logs.push(fullEvent);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    if (process.env.NODE_ENV !== 'production') {
      console.log(
        `[AI Tracing] Agent: ${fullEvent.agentName} | Provider: ${fullEvent.provider} (${fullEvent.model}) | Latency: ${fullEvent.latencyMs}ms | Success: ${fullEvent.success}`
      );
    }
  }

  /**
   * Retrieve aggregate performance stats
   */
  getPerformanceSummary() {
    if (this.logs.length === 0) {
      return { totalCalls: 0, avgLatencyMs: 0, successRate: 100 };
    }

    const totalCalls = this.logs.length;
    const successfulCalls = this.logs.filter(l => l.success).length;
    const totalLatency = this.logs.reduce((sum, l) => sum + l.latencyMs, 0);

    return {
      totalCalls,
      successRate: Math.round((successfulCalls / totalCalls) * 100),
      avgLatencyMs: Math.round(totalLatency / totalCalls),
      recentLogs: this.logs.slice(-10),
    };
  }
}

export const aiLogger = new AIObservabilityLogger();
