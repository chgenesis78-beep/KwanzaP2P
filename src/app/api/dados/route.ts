
import { NextResponse } from "next/server";
import { getStore, saveStore } from "@/lib/db";
import { currentRate } from "@/lib/rates";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "Não autorizado." },
        { status: 401 }
      );
    }

    const db = await getStore();

    if (session.role === "admin") {
      return NextResponse.json({
        orders: db.orders,
        config: db.config,
        rate: await currentRate(),
        sold: db.orders
          .filter((order) => order.status === "concluido")
          .reduce((total, order) => total + Number(order.usdt || 0), 0),
        volume: db.orders
          .filter((order) => order.status === "concluido")
          .reduce((total, order) => total + Number(order.amount || 0), 0),
        clients: db.users.length,
        assistantCount: db.assistants.length,
        users: db.users.map(({ passwordHash, ...user }) => user),
        assistants: db.assistants.map(({ passwordHash, ...assistant }) => assistant),
        recoveries: db.recoveries,
      });
    }

    if (session.role === "assistant") {
      return NextResponse.json({
        orders: db.orders,
        rate: await currentRate(),
      });
    }

    const userOrders = db.orders.filter(
      (order) => order.userId === session.id
    );

    return NextResponse.json({
      orders: userOrders,
      rate: await currentRate(),
    });
  } catch (error) {
    console.error("Erro ao carregar dados:", error);

    return NextResponse.json(
      { error: "Não foi possível carregar os dados." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "Não autorizado." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const db = await getStore();

    if (session.role !== "admin") {
      return NextResponse.json(
        { error: "Sem permissão para esta operação." },
        { status: 403 }
      );
    }

    if (body.config) {
      db.config = {
        ...db.config,
        ...body.config,
      };

      await saveStore(db);

      return NextResponse.json({
        success: true,
        message: "Configurações atualizadas.",
      });
    }

    return NextResponse.json(
      { error: "Operação inválida." },
      { status: 400 }
    );
  } catch (error) {
    console.error("Erro ao atualizar dados:", error);

    return NextResponse.json(
      { error: "Não foi possível atualizar os dados." },
      { status: 500 }
    );
  }
}
