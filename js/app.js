'use strict';
const $ = id => document.getElementById(id);
const key = 'peopledesk-employees-v1';
let employees = [];
try { employees = JSON.parse(localStorage.getItem(key) || '[]'); if (!Array.isArray(employees)) employees = []; } catch { employees = []; }
let editing = null;
function persist(next) { try { localStorage.setItem(key, JSON.stringify(next)); employees = next; return true; } catch { $('message').textContent = 'Unable to save data in this browser.'; return false; } }
function resetForm() { editing = null; $('employee-form').reset(); $('form-title').textContent = 'Register employee'; $('save').textContent = 'Add employee'; $('cancel').hidden = true; }
$('employee-form').addEventListener('submit', event => {
 event.preventDefault();
 const record = Object.fromEntries(['name','email','department','role'].map(k => [k,$(k).value.trim()]));
 if (Object.values(record).some(v => !v)) { $('message').textContent = 'Complete every field.'; return; }
 if (employees.some(e => e.email.toLowerCase() === record.email.toLowerCase() && e.id !== editing)) { $('message').textContent = 'Email already exists.'; return; }
 if (persist([...employees,{...record,id:globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`}])) { resetForm(); $('message').textContent = 'Employee registered.'; render(); }
});
function render() {}
