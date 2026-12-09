import {World,GL} from './engine.mjs';
import {verify} from './checks.mjs';
for(const name of verify(World,GL))console.log('PASS '+name);
