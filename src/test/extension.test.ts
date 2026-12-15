import * as assert from 'assert';
import * as vscode from 'vscode';
import { validateFileName } from '../utils/fileUtils';
import { execFilePromise } from '../utils/testRunner';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('validateFileName rejects unsafe and reserved names', () => {
		assert.strictEqual(validateFileName('valid-name'), true);
		assert.strictEqual(validateFileName('../escape'), false);
		assert.strictEqual(validateFileName('bad/name'), false);
		assert.strictEqual(validateFileName('..'), false);
		assert.strictEqual(validateFileName('CON'), false);
		assert.strictEqual(validateFileName('CON.cpp'), false);
		assert.strictEqual(validateFileName('solution.'), false);
		assert.strictEqual(validateFileName(' trailing'), false);
		assert.strictEqual(validateFileName('trailing '), false);
	});

	test('compiler invocation supports paths containing shell characters', async function () {
		if (process.platform === 'win32') {
			this.skip();
		}

		const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cp-helper test $() '));
		const sourcePath = path.join(tempDir, 'solution $.cpp');
		const executablePath = path.join(tempDir, 'solution');
		fs.writeFileSync(sourcePath, 'int main() { return 0; }\n');

		try {
			await execFilePromise('g++', ['-o', executablePath, sourcePath]);
			assert.strictEqual(fs.existsSync(executablePath), true);
		} finally {
			fs.rmSync(tempDir, { recursive: true, force: true });
		}
	});
});
