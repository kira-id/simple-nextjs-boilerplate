#!/bin/bash

pip install --upgrade pip
pip install pre-commit

pnpm prepare

pnpm install -g @mako10k/mcp-shell-server
