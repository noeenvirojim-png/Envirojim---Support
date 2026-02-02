'use server'

import { query } from '@/db';
import { DiagnosticNode } from '@/types/schema';

/**
 * Voice Diagnosis Backend
 * Handles the "Graph Traversal" for the Voice UI.
 */

export async function getRootNode(machineModel?: string): Promise<DiagnosticNode | null> {
    // Try to find a specific root for this model, otherwise generic
    const sql = `
    SELECT * FROM diagnostic_nodes 
    WHERE parent_node_id IS NULL 
    AND (machine_model = $1 OR machine_model IS NULL)
    ORDER BY machine_model NULLS LAST
    LIMIT 1
  `;
    const rows = await query<DiagnosticNode>(sql, [machineModel]);
    return rows[0] || null;
}

export async function getNextNode(nodeId: string): Promise<DiagnosticNode | null> {
    const rows = await query<DiagnosticNode>(
        'SELECT * FROM diagnostic_nodes WHERE id = $1',
        [nodeId]
    );
    return rows[0] || null;
}

export async function findNodeByVoiceInput(voiceText: string, validOptionIds: string[]) {
    // In a real implementation, this would use Gemini to "Fuzzy Match" 
    // the user's spoken text against the valid options.
    // For now, we simulate a direct match or "id" match.

    // Placeholder Algorithm:
    // 1. Get all target nodes for the current options
    // 2. See if voiceText contains keywords from the option label
    return null; // To be connected to Gemini Semantic Router
}
