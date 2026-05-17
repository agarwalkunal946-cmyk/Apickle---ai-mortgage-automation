import { useState, useEffect } from 'react';
import { Application, User, AuditLog, Lender, PolicyRule } from '../types';
import { DUMMY_APPLICANTS, DUMMY_LENDERS, DUMMY_POLICIES, DUMMY_AUDIT_LOGS } from '../data/mockData';

export function useLocalStorage() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('apickle_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('apickle_applications');
    return saved ? JSON.parse(saved) : DUMMY_APPLICANTS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('apickle_audit');
    return saved ? JSON.parse(saved) : DUMMY_AUDIT_LOGS;
  });

  useEffect(() => {
    localStorage.setItem('apickle_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('apickle_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('apickle_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const login = (name: string, email: string) => {
    const newUser: User = { id: 'U-' + Math.random().toString(36).substr(2, 9), name, email, role: 'Admin' };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const addApplication = (app: Application) => {
    setApplications(prev => [app, ...prev]);
    addAuditLog({
      id: 'LOG-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      applicationId: app.id,
      action: 'Application Created',
      layer: 'Capture',
      actor: user?.name || 'Anonymous',
      policyVersion: 'v2.4',
      details: `New application submitted for ${app.applicantName}.`
    });
  };

  const addAuditLog = (log: AuditLog) => {
    setAuditLogs(prev => [log, ...prev]);
  };

  return {
    user,
    applications,
    auditLogs,
    login,
    logout,
    addApplication,
    addAuditLog,
    lenders: DUMMY_LENDERS,
    policies: DUMMY_POLICIES
  };
}
