// imageUrl is pre-built by API routes via urlFor() from @sanity/image-url
export function getImageUrl(project) {
    return project.imageUrl ?? null;
}
