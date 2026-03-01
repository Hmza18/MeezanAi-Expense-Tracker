import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { updateTransactionSchema } from "@/lib/validations/transaction";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions/:id][GET] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !data) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions/:id][GET] Not found", { userId: user.id, id, error });
    }
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions/:id][GET] success", { userId: user.id, id });
  }

  return NextResponse.json(data);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions/:id][PATCH] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { data: existing } = await supabase
    .from("transactions")
    .select("id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!existing) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions/:id][PATCH] Transaction not found", {
        userId: user.id,
        id,
      });
    }
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions/:id][PATCH] Invalid JSON body", {
        userId: user.id,
        id,
      });
    }
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = updateTransactionSchema.safeParse(body);
  if (!parsed.success) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions/:id][PATCH] Validation failed", {
        userId: user.id,
        id,
        issues: parsed.error.flatten(),
      });
    }
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};
  if (parsed.data.type !== undefined) updates.type = parsed.data.type;
  if (parsed.data.amount_bhd !== undefined) updates.amount_bhd = parsed.data.amount_bhd;
  if (parsed.data.original_amount_text !== undefined) updates.original_amount_text = parsed.data.original_amount_text;
  if (parsed.data.merchant !== undefined) updates.merchant = parsed.data.merchant;
  if (parsed.data.note !== undefined) updates.note = parsed.data.note;
  if (parsed.data.date_iso !== undefined) updates.date_iso = parsed.data.date_iso;

  if (parsed.data.category_slug != null && parsed.data.category_slug !== "") {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", parsed.data.category_slug)
      .single();
    if (cat) {
      updates.category_id = cat.id;
      updates.category_slug = parsed.data.category_slug;
    }
  } else if (parsed.data.category_id != null) {
    const { data: cat } = await supabase
      .from("categories")
      .select("slug")
      .eq("id", parsed.data.category_id)
      .single();
    if (cat) {
      updates.category_id = parsed.data.category_id;
      updates.category_slug = cat.slug;
    }
  }

  const { data: updated, error } = await supabase
    .from("transactions")
    .update(updates)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions/:id][PATCH] update error", {
        userId: user.id,
        id,
        error,
      });
    }
    return NextResponse.json(
      { error: "Failed to update transaction" },
      { status: 500 }
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions/:id][PATCH] success", { userId: user.id, id });
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions/:id][DELETE] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions/:id][DELETE] delete error", {
        userId: user.id,
        id,
        error,
      });
    }
    return NextResponse.json(
      { error: "Failed to delete transaction" },
      { status: 500 }
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions/:id][DELETE] success", { userId: user.id, id });
  }

  return new NextResponse(null, { status: 204 });
}
