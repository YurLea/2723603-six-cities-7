#!/usr/bin/env node
import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();

import chalk from 'chalk';

import { createContainer } from '../app/container.js';
import { CLIApplication } from './application.js';
import { HelpCommand } from './commands/help.command.js';
import { VersionCommand } from './commands/version.command.js';
import { GenerateCommand } from './commands/generate.command.js';
import { ImportCommand } from './commands/import.command.js';
import type { ICommand } from './commands/command.interface.js';

const HELP_TEXT = `
${chalk.bold('Программа для подготовки данных для REST API сервера.')}

${chalk.bold('Пример:')} cli.js --<command> [--arguments]

${chalk.bold('Команды:')}
  ${chalk.cyan('--version')}                                  выводит номер версии
  ${chalk.cyan('--help')}                                     печатает этот текст
  ${chalk.cyan('--import <path> [mongoUri]')}                 импортирует TSV в MongoDB (по умолчанию MONGO_URI)
  ${chalk.cyan('--generate <n> <path> <url>')}                генерирует TSV с тестовыми данными
`.trim();

const helpCommand = new HelpCommand(HELP_TEXT);
const app = new CLIApplication(helpCommand);

// Зависимости импорта требуют переменных окружения, поэтому создаются только
// при его запуске: остальные команды работают и без .env.
const importCommand: ICommand = {
  getName: () => '--import',
  execute: async (args) => {
    try {
      await createContainer().get(ImportCommand).execute(args);
    } catch (error: unknown) {
      console.log(chalk.red(error instanceof Error ? error.message : String(error)));
      process.exitCode = 1;
    }
  },
};

app.register(helpCommand);
app.register(new VersionCommand());
app.register(importCommand);
app.register(new GenerateCommand());

await app.process(process.argv);
