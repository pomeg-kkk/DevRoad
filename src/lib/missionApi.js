import { supabase } from './supabase';

export async function fetchLearningData(userId) {
  const [courseResult, missionResult] = await Promise.all([
    supabase
      .from('courses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at'),

    supabase
      .from('missions')
      .select('*')
      .eq('user_id', userId)
      .order('stage')
      .order('code'),
  ]);

  if (courseResult.error) throw courseResult.error;
  if (missionResult.error) throw missionResult.error;

  const courses = courseResult.data;
  const courseOrder = new Map(
    courses.map((course, index) => [course.id, index])
  );

  const missions = [...missionResult.data].sort((a, b) => {
    return (
      courseOrder.get(a.course_id) -
        courseOrder.get(b.course_id) ||
      a.stage - b.stage ||
      a.code.localeCompare(b.code, 'ko', {
        numeric: true,
      })
    );
  });

  return { courses, missions };
}

export async function fetchMissionDetail(userId, id) {
  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!uuidPattern.test(id)) {
    return null;
  }

  const { data: mission, error } = await supabase
    .from('missions')
    .select('*')
    .eq('user_id', userId)
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  if (!mission) return null;

  const { data: course, error: courseError } =
    await supabase
      .from('courses')
      .select('id, name')
      .eq('user_id', userId)
      .eq('id', mission.course_id)
      .maybeSingle();

  if (courseError) throw courseError;

  return { mission, course };
}
function toMissionPayload(values) {
  return {
    course_id: values.course_id,
    stage: Number(values.stage),
    code: values.code.trim(),
    title: values.title.trim(),
    description: values.description.trim(),
    status: values.status,
    github_url: values.github_url.trim() || null,
    deployment_url: values.deployment_url.trim() || null,
    due_date: values.due_date || null,
  };
}

// CREATE - 등록
export async function createMission(userId, values) {
  const payload = toMissionPayload(values);

  const { data, error } = await supabase
    .from('missions')
    .insert({
      ...payload,
      user_id: userId,
    })
    .select('id')
    .single();

  if (error) throw error;

  return data;
}

// UPDATE - 수정
export async function updateMission(userId, id, values) {
  const payload = toMissionPayload(values);

  const { data, error } = await supabase
    .from('missions')
    .update(payload)
    .eq('id', id)
    .eq('user_id', userId)
    .select('id')
    .single();

  if (error) throw error;

  return data;
}

// DELETE - 삭제
export async function deleteMission(userId, id) {
  const { error } = await supabase
    .from('missions')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
    .select('id')
    .single();

  if (error) throw error;
}