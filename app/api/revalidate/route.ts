import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

function isAuthorized(secret: string | null) {
  return secret && secret === process.env.REVALIDATE_SECRET;
}

async function parseBody(request: NextRequest) {
  try {
    const data = await request.json();
    return {
      paths: Array.isArray(data?.paths)
        ? (data.paths as string[])
        : data?.path
          ? [data.path as string]
          : [],
      secret: typeof data?.secret === "string" ? (data.secret as string) : null,
    };
  } catch {
    return { paths: [] as string[], secret: null as string | null };
  }
}

async function revalidate(request: NextRequest, providedPaths: string[] = []) {
  const searchPaths = request.nextUrl.searchParams.getAll("path");
  const querySecret = request.nextUrl.searchParams.get("secret");
  const body = await parseBody(request);

  const secret = querySecret || body.secret;
  if (!isAuthorized(secret)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const paths = providedPaths.length
    ? providedPaths
    : body.paths.length
      ? body.paths
      : searchPaths;
  if (!paths.length) {
    return NextResponse.json({ message: "No paths provided" }, { status: 400 });
  }

  paths.forEach((path) => revalidatePath(path));
  return NextResponse.json({ revalidated: true, paths });
}

export async function GET(request: NextRequest) {
  return revalidate(request);
}

export async function POST(request: NextRequest) {
  return revalidate(request);
}
