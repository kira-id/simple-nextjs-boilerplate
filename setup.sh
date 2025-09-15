#!/bin/bash

pip install --upgrade pip
pip install pre-commit

pnpm prepare

pnpm install -g @modelcontextprotocol/sdk zod child_process path util
