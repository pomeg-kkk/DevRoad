import { supabase } from './supabase';

import {
  initialCourses,
  initialMissions,
} from './seedData';

export async function importInitialData(userId) {
  if (!userId) {
    throw new Error('로그인이 필요합니다.');
  }

  // 학습 과정 등록
  for (const course of initialCourses) {
    const { error } = await supabase
      .from('courses')
      .upsert(
        {
          user_id: userId,
          name: course.name,
          kind: 'course',
        },
        {
          onConflict: 'user_id,name',
          ignoreDuplicates: true,
        }
      );

    if (error) throw error;
  }

  // 실제 데이터베이스의 과정 ID 조회
  const { data: courses, error: courseError } =
    await supabase
      .from('courses')
      .select('id, name')
      .eq('user_id', userId)
      .in(
        'name',
        initialCourses.map((course) => course.name)
      );

  if (courseError) throw courseError;

  // 임시 과정 ID와 실제 UUID 연결
  const courseIdMap = {};

  for (const course of initialCourses) {
    const savedCourse = courses.find(
      (item) => item.name === course.name
    );

    if (!savedCourse) {
      throw new Error(`${course.name} 과정 등록 실패`);
    }

    courseIdMap[course.id] = savedCourse.id;
  }

  // 초기 미션 22개 구성
  const missions = initialMissions.map((mission) => ({
    user_id: userId,
    course_id: courseIdMap[mission.courseId],
    stage: mission.stage,
    code: mission.code,
    title: mission.title,
    status: mission.status,
    description: '',
  }));

  // 미션 등록 및 중복 방지
  const { error: missionError } = await supabase
    .from('missions')
    .upsert(missions, {
      onConflict: 'course_id,code',
      ignoreDuplicates: true,
    });

  if (missionError) throw missionError;

  // 실제 저장된 미션 개수 확인
  const { count, error: countError } = await supabase
    .from('missions')
    .select('id', {
      count: 'exact',
      head: true,
    })
    .eq('user_id', userId);

  if (countError) throw countError;

  return count;
}