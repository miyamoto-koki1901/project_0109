
export interface AnalysisResult {
  title: string;
  summary: string;
  pythonCode: string;
  keyFeatures: string[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
