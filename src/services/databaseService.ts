import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  Query,
  DocumentData
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Project, Skill, MatchResult } from '../types';

// ============ PROJECTS ============

/**
 * Create a new project
 */
export const createProject = async (projectData: Omit<Project, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'projects'), projectData);
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create project: ${error.message}`);
  }
};

/**
 * Get all projects
 */
export const getAllProjects = async (): Promise<Project[]> => {
  try {
    const q = query(collection(db, 'projects'), orderBy('createdDate', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as Project[];
  } catch (error: any) {
    throw new Error(`Failed to fetch projects: ${error.message}`);
  }
};

/**
 * Get project by ID
 */
export const getProjectById = async (projectId: string): Promise<Project | null> => {
  try {
    const projectDoc = await getDoc(doc(db, 'projects', projectId));
    if (projectDoc.exists()) {
      return {
        ...projectDoc.data(),
        id: projectDoc.id
      } as Project;
    }
    return null;
  } catch (error: any) {
    throw new Error(`Failed to fetch project: ${error.message}`);
  }
};

/**
 * Get projects by manager ID
 */
export const getProjectsByManager = async (managerId: string): Promise<Project[]> => {
  try {
    const q = query(
      collection(db, 'projects'),
      where('manager.id', '==', managerId),
      orderBy('createdDate', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as Project[];
  } catch (error: any) {
    throw new Error(`Failed to fetch projects: ${error.message}`);
  }
};

/**
 * Update project
 */
export const updateProject = async (projectId: string, updates: Partial<Project>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'projects', projectId), updates);
  } catch (error: any) {
    throw new Error(`Failed to update project: ${error.message}`);
  }
};

/**
 * Delete project
 */
export const deleteProject = async (projectId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error: any) {
    throw new Error(`Failed to delete project: ${error.message}`);
  }
};

// ============ SKILLS ============

/**
 * Create a new skill
 */
export const createSkill = async (skillData: Omit<Skill, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'skills'), skillData);
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create skill: ${error.message}`);
  }
};

/**
 * Get all skills
 */
export const getAllSkills = async (): Promise<Skill[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'skills'));
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as Skill[];
  } catch (error: any) {
    throw new Error(`Failed to fetch skills: ${error.message}`);
  }
};

/**
 * Get skills by category
 */
export const getSkillsByCategory = async (category: string): Promise<Skill[]> => {
  try {
    const q = query(collection(db, 'skills'), where('category', '==', category));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as Skill[];
  } catch (error: any) {
    throw new Error(`Failed to fetch skills: ${error.message}`);
  }
};

// ============ MATCH RESULTS ============

/**
 * Create a new match result
 */
export const createMatchResult = async (matchData: Omit<MatchResult, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'matchResults'), matchData);
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create match result: ${error.message}`);
  }
};

/**
 * Get match results for a project
 */
export const getMatchResultsByProject = async (projectId: string): Promise<MatchResult[]> => {
  try {
    const q = query(
      collection(db, 'matchResults'),
      where('projectId', '==', projectId),
      orderBy('matchScore', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as any as MatchResult[];
  } catch (error: any) {
    throw new Error(`Failed to fetch match results: ${error.message}`);
  }
};

/**
 * Get match results for an employee
 */
export const getMatchResultsByEmployee = async (employeeId: string): Promise<MatchResult[]> => {
  try {
    const q = query(
      collection(db, 'matchResults'),
      where('employeeId', '==', employeeId),
      orderBy('matchScore', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as any as MatchResult[];
  } catch (error: any) {
    throw new Error(`Failed to fetch match results: ${error.message}`);
  }
};

/**
 * Update match result
 */
export const updateMatchResult = async (
  matchId: string,
  updates: Partial<MatchResult>
): Promise<void> => {
  try {
    await updateDoc(doc(db, 'matchResults', matchId), updates);
  } catch (error: any) {
    throw new Error(`Failed to update match result: ${error.message}`);
  }
};

// ============ GENERIC HELPERS ============

/**
 * Create a batch write operation
 */
export const saveBatchData = async (
  collectionName: string,
  dataArray: DocumentData[]
): Promise<void> => {
  try {
    for (const data of dataArray) {
      await addDoc(collection(db, collectionName), data);
    }
  } catch (error: any) {
    throw new Error(`Failed to save batch data: ${error.message}`);
  }
};
