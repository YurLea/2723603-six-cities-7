import fs from 'node:fs';
import chalk from 'chalk';
import type { ICommand } from './command.interface.js';

export class VersionCommand implements ICommand {
  public getName(): string {
    return '--version';
  }

  public execute(): void {
    // Путь считается от модуля, чтобы команда работала из любой директории.
    const packageJsonUrl = new URL('../../../package.json', import.meta.url);
    const raw = fs.readFileSync(packageJsonUrl, 'utf-8');
    const parsed = JSON.parse(raw) as { version?: string };

    console.log(chalk.yellow(parsed.version ?? 'unknown'));
  }
}
