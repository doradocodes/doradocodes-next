export function getImageUrl(project) {
    const files = project.properties?.imageUrl?.files;
    if (!files?.length) return null;
    const f = files[0];
    return f.type === 'external' ? f.external.url : f.file?.url ?? null;
}
