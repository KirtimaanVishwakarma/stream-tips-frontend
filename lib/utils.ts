export const findNameInitials = (name: string) => {
    const initials = name.split(" ").map((n) => n[0].toUpperCase()).join("");
    return initials;
}