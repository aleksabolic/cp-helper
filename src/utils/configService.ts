import * as vscode from 'vscode';

export class ConfigService {
  static get categories(): string[] {
    return vscode.workspace.getConfiguration('cp-helper').get('categories') || [];
  }

  static get templatePath(): string {
    return vscode.workspace.getConfiguration('cp-helper').get('templatePath') || '';
  }
  
  static get timeoutDuration(): number {
    const timeout = vscode.workspace.getConfiguration('cp-helper').get<number>('timeout');
    return typeof timeout === 'number' && Number.isFinite(timeout) && timeout > 0 ? timeout : 2000;
  }

  static get latexTemplatePath(): string {
    return vscode.workspace.getConfiguration('cp-helper').get('latexTemplatePath') || '';
  }
}