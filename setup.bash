#!/bin/bash

pip install --upgrade pip
pip install pre-commit
pre-commit install

pnpm prepare
