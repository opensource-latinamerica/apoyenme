---
title: "Quiero donar"
date: 2026-07-30
draft: false
description: "Ofrece lo que ya no usas para que alguien más lo aproveche."
---

¿Tienes algo que ya no usas? Compártelo con la comunidad. No importa qué sea ni por qué lo das.

> **Nota:** por ahora solo disponible en México.

<form action="https://formsubmit.co/" method="POST" class="mt-8 space-y-4 not-prose">
  <div>
    <label for="nombre" class="block text-sm font-semibold text-gray-900 dark:text-gray-100">Nombre o apodo</label>
    <input type="text" id="nombre" name="nombre" required class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700" />
  </div>
  <div>
    <label for="categoria" class="block text-sm font-semibold text-gray-900 dark:text-gray-100">¿Qué donas?</label>
    <select id="categoria" name="categoria" class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700">
      <option value="libros">Libros</option>
      <option value="computadoras">Computadoras</option>
      <option value="mascotas">Cosas para mascotas</option>
      <option value="tiempo-para-ensenar">Tiempo para enseñar</option>
      <option value="otro">Otro</option>
    </select>
  </div>
  <div>
    <label for="ciudad" class="block text-sm font-semibold text-gray-900 dark:text-gray-100">Ciudad</label>
    <input type="text" id="ciudad" name="ciudad" class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700" />
  </div>
  <div>
    <label for="descripcion" class="block text-sm font-semibold text-gray-900 dark:text-gray-100">Descripción</label>
    <textarea id="descripcion" name="descripcion" rows="4" class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700"></textarea>
  </div>
  <div>
    <label for="email" class="block text-sm font-semibold text-gray-900 dark:text-gray-100">Correo</label>
    <input type="email" id="email" name="email" required class="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700" />
  </div>
  <button type="submit" class="inline-flex justify-center px-6 py-3 text-base font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition">Ofrecer</button>
</form>
