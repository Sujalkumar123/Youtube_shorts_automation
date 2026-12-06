#!/bin/bash
# new.sh <name> : copy base engine from parikrama
set -e; cd /root/work; rm -rf $1; cp -r ${2:-jaswant} $1; find $1/renders $1/review $1/data -mindepth 1 -delete
