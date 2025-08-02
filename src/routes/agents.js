const express = require('express');
const agentController = require('../controllers/agentController');
const { validateAgentId, validatePagination, validateFilters } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

/**
 * @route GET /api/agents/:id
 * @desc Get agent details by ID
 * @access Public
 */
router.get('/:id', validateAgentId, agentController.getAgentById);

/**
 * @route GET /api/agents
 * @desc Get all agents with optional filtering
 * @access Private
 */
router.get('/', authenticateToken, validatePagination, validateFilters, agentController.getAllAgents);

module.exports = router; 