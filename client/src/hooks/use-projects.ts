import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  SHOTS_ORIGIN,
  toCaseFiles,
  toProjects,
  type CaseFile,
  type Repo,
  type RepoDetail,
  type RepoSnapshot,
  type ShotIndex,
} from "@/lib/projects";
import { projectOverrides } from "@/data/projects.overrides";
import snapshot from "@/data/projects.snapshot.json";

const built = snapshot as RepoSnapshot;

const getJson = async <T,>(url: string): Promise<T> => {
  const res = await fetch(url);
  const body: unknown = await res.json().catch(() => null); // read even on errors, so the request closes
  if (!res.ok || body === null) throw new Error(`${url} ${res.status}`);
  return body as T;
};

/**
 * The repo list renders from the last build's snapshot immediately, then swaps in the live list
 * from `/api/projects` (CDN-cached GitHub), so a new repo shows up without a deploy.
 */
function useRepos() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => (await getJson<{ repos: Repo[] }>("/api/projects")).repos,
    initialData: built.repos,
    initialDataUpdatedAt: 0, // always check the live list once
    staleTime: 30 * 60_000,
    retry: false,
  }).data;
}

/** What the home server has shot; while it is unknown or unreachable the build's copies are used. */
function useShotIndex() {
  return useQuery({
    queryKey: ["shots"],
    queryFn: () => getJson<ShotIndex>(`${SHOTS_ORIGIN}/index.json`),
    staleTime: 60 * 60_000,
    retry: false,
  }).data;
}

export function useCaseFiles(): CaseFile[] {
  const repos = useRepos();
  const served = useShotIndex();
  return useMemo(() => toCaseFiles(repos, built.shots, projectOverrides, served), [repos, served]);
}

export function useProjects() {
  const files = useCaseFiles();
  return useMemo(() => toProjects(files, projectOverrides), [files]);
}

/** README, languages and commits: live from `/api/repo`, else the copy written at the last sync. */
export function useRepoDetail(file: CaseFile | undefined) {
  return useQuery({
    queryKey: ["repo", file?.repo],
    enabled: Boolean(file),
    queryFn: () =>
      getJson<RepoDetail>(`/api/repo?name=${encodeURIComponent(file!.repo)}`).catch(() =>
        getJson<RepoDetail>(`/files/${file!.slug}.json`),
      ),
    staleTime: 60 * 60_000,
    retry: false,
  });
}

/** The public contribution calendar, one count per day ending today; undefined until it arrives or if GitHub fails. */
export function useContributions() {
  return useQuery({
    queryKey: ["contributions"],
    queryFn: async () => (await getJson<{ days: { date: string; count: number }[] }>("/api/contributions")).days,
    staleTime: 6 * 60 * 60_000,
    retry: false,
  }).data;
}
