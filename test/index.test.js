const {encode,decode}=require('../src');const a=require('node:assert');const t=require('node:test');
t('caesar',()=>{a.strictEqual(encode('Hello, World!',3),'Khoor, Zruog!');a.strictEqual(decode('Khoor',3),'Hello');});
