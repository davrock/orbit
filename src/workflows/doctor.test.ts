// 🛸 ORBIT Doctor Tests

import { describe, expect, it, vi } from 'vitest';
import { buildDoctorJsonResult, runDoctor, type DiagnosticCheck } from './doctor.js';

describe('doctor JSON diagnostics', () => {
  it('builds a valid machine-readable result', () => {
    const checks: DiagnosticCheck[] = [
      { name: 'Node.js Version', status: 'pass', message: 'v20.0.0 supported' },
      { name: 'Git Installation', status: 'pass', message: 'git 2.0' }
    ];

    const result = buildDoctorJsonResult(checks, 'v20.0.0', '1.1.0');

    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
    expect(result).toMatchObject({
      version: '1.1.0',
      nodeVersion: 'v20.0.0',
      nodeSupported: true,
      ok: true,
      checks
    });
  });

  it('sets ok false and nodeSupported false for required failures', () => {
    const checks: DiagnosticCheck[] = [
      { name: 'Node.js Version', status: 'fail', message: 'Unsupported' },
      { name: 'Write Permissions', status: 'fail', message: 'Cannot write' }
    ];

    expect(buildDoctorJsonResult(checks, 'v18.0.0', '1.1.0')).toMatchObject({
      nodeSupported: false,
      ok: false
    });
  });

  it('prints only a JSON document and sets a non-zero exit code', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const previousExitCode = process.exitCode;
    process.exitCode = undefined;

    try {
      await runDoctor({ json: true });
      expect(log).toHaveBeenCalledOnce();
      const output = log.mock.calls[0]?.[0];
      expect(typeof output).toBe('string');
      const result = JSON.parse(output as string) as Record<string, unknown>;
      expect(result).toHaveProperty('version');
      expect(result).toHaveProperty('nodeVersion');
      expect(result).toHaveProperty('nodeSupported');
      expect(result).toHaveProperty('ok');
      expect(result).toHaveProperty('checks');
      expect(process.exitCode).toBe(result.ok ? 0 : 1);
    } finally {
      log.mockRestore();
      process.exitCode = previousExitCode;
    }
  });

  it('runDoctor sets exit code 0 for passing JSON checks', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const previousExitCode = process.exitCode;
    process.exitCode = undefined;

    try {
      await runDoctor({
        json: true,
        checks: [{ name: 'Node.js Version', status: 'pass', message: 'supported' }]
      });

      expect(process.exitCode).toBe(0);
      const output = JSON.parse(log.mock.calls[0]?.[0] as string) as Record<string, unknown>;
      expect(output.ok).toBe(true);
    } finally {
      log.mockRestore();
      process.exitCode = previousExitCode;
    }
  });

  it('runDoctor sets exit code 1 for failing JSON checks', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const previousExitCode = process.exitCode;
    process.exitCode = undefined;

    try {
      await runDoctor({
        json: true,
        checks: [{ name: 'Write Permissions', status: 'fail', message: 'cannot write' }]
      });

      expect(process.exitCode).toBe(1);
      const output = JSON.parse(log.mock.calls[0]?.[0] as string) as Record<string, unknown>;
      expect(output.ok).toBe(false);
    } finally {
      log.mockRestore();
      process.exitCode = previousExitCode;
    }
  });
});
