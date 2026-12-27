import {
  useState,
  useEffect,
  useCallback,
} from 'react';

import { useAuth } from '../context/AuthContext';

import {
  fetchLearningData,
  fetchMissionDetail,
} from '../lib/missionApi';

function useRemoteData(loader, key = '') {
  const { user } = useAuth();
  const userId = user?.id;

  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!userId) return;

    let active = true;

    async function load() {
      try {
        const data = await loader(userId, key);

        if (active) {
          setResult({
            userId,
            key,
            attempt,
            data,
            error: '',
          });
        }
      } catch (error) {
        if (active) {
          setResult({
            userId,
            key,
            attempt,
            data: null,
            error: error.message || '데이터 요청 실패',
          });
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [loader, userId, key, attempt]);

  const isCurrent =
    result !== null &&
    result.userId === userId &&
    result.key === key &&
    result.attempt === attempt;

  const retry = useCallback(() => {
    setAttempt((previous) => previous + 1);
  }, []);

  return {
    data: isCurrent ? result.data : null,
    loading: !isCurrent,
    error: isCurrent ? result.error : '',
    retry,
  };
}

export function useLearningData() {
  return useRemoteData(fetchLearningData);
}

export function useMissionDetail(id) {
  return useRemoteData(fetchMissionDetail, id ?? '');
}