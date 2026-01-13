#!/usr/bin/env node

import { Command } from "commander";
import { initDatabase } from "./cli/init.js";
import { goalAddCommand } from "./cli/goalAdd.js";
import { goalListCommand } from "./cli/goalList.js";
import { goalViewCommand } from "./cli/goalView.js";


const program = new Command();

program
  .name("goaltrack")
  .description("CLI tool for tracking life goals")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize goaltrack database")
  .action(initDatabase);

goalAddCommand(program);
goalListCommand(program);
goalViewCommand(program);

program.parse();
