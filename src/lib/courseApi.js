import { supabase } from './supabase';

// 학습 과정 등록
export async function createCourse(userId, values) {
  const { data, error } = await supabase
    .from('courses')
    .insert({
      user_id: userId,
      name: values.name.trim(),
      kind: values.kind,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

// 학습 과정 수정
export async function updateCourse(userId, id, values) {
  const { data, error } = await supabase
    .from('courses')
    .update({
      name: values.name.trim(),
      kind: values.kind,
    })
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// 학습 과정 삭제
export async function deleteCourse(userId, id) {
  const { error } = await supabase
    .from('courses')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
    .select('id')
    .single();

  if (error) throw error;
}