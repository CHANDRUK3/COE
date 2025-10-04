const express = require('express');
const router = express.Router();
const HealthData = require('../models/HealthData');

// GET /api/healthdata - Fetch health data with optional filters
router.get('/', async (req, res) => {
  try {
    const { 
      region, 
      diseaseType, 
      severity, 
      startDate, 
      endDate, 
      limit = 50 
    } = req.query;
    
    let query = {};
    
    if (region) query.region = region;
    if (diseaseType) query.diseaseType = diseaseType;
    if (severity) query.severity = severity;
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    const healthData = await HealthData
      .find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      data: healthData,
      count: healthData.length
    });
  } catch (error) {
    console.error('Error fetching health data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch health data',
      error: error.message
    });
  }
});

// POST /api/healthdata - Store new health data
router.post('/', async (req, res) => {
  try {
    const healthData = new HealthData(req.body);
    await healthData.save();
    
    res.status(201).json({
      success: true,
      message: 'Health data stored successfully',
      data: healthData
    });
  } catch (error) {
    console.error('Error storing health data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to store health data',
      error: error.message
    });
  }
});

// GET /api/healthdata/stats - Get health data statistics for dashboard
router.get('/stats', async (req, res) => {
  try {
    const { region, days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    let matchQuery = { timestamp: { $gte: startDate } };
    if (region) {
      matchQuery.region = region;
    }
    
    const stats = await HealthData.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            diseaseType: '$diseaseType',
            region: '$region'
          },
          totalCases: { $sum: '$caseCount' },
          avgSeverity: {
            $avg: {
              $switch: {
                branches: [
                  { case: { $eq: ['$severity', 'mild'] }, then: 1 },
                  { case: { $eq: ['$severity', 'moderate'] }, then: 2 },
                  { case: { $eq: ['$severity', 'severe'] }, then: 3 },
                  { case: { $eq: ['$severity', 'critical'] }, then: 4 }
                ],
                default: 0
              }
            }
          },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.diseaseType',
          totalCases: { $sum: '$totalCases' },
          regions: {
            $push: {
              region: '$_id.region',
              cases: '$totalCases',
              avgSeverity: '$avgSeverity'
            }
          }
        }
      }
    ]);
    
    // Get overall statistics
    const overallStats = await HealthData.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          totalCases: { $sum: '$caseCount' },
          avgCasesPerDay: { $avg: '$caseCount' },
          maxCases: { $max: '$caseCount' },
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      success: true,
      data: {
        byDiseaseType: stats,
        overall: overallStats[0] || {
          totalCases: 0,
          avgCasesPerDay: 0,
          maxCases: 0,
          count: 0
        }
      }
    });
  } catch (error) {
    console.error('Error fetching health stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch health statistics',
      error: error.message
    });
  }
});

// GET /api/healthdata/trends - Get disease trend data for charts
router.get('/trends', async (req, res) => {
  try {
    const { region, diseaseType, days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    let matchQuery = { timestamp: { $gte: startDate } };
    if (region) matchQuery.region = region;
    if (diseaseType) matchQuery.diseaseType = diseaseType;
    
    const trends = await HealthData.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
            diseaseType: '$diseaseType'
          },
          totalCases: { $sum: '$caseCount' }
        }
      },
      {
        $sort: { '_id.date': 1 }
      }
    ]);
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Error fetching health trends:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch health trends',
      error: error.message
    });
  }
});

// PUT /api/healthdata/:id - Update health data
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const healthData = await HealthData.findByIdAndUpdate(
      id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!healthData) {
      return res.status(404).json({
        success: false,
        message: 'Health data not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Health data updated successfully',
      data: healthData
    });
  } catch (error) {
    console.error('Error updating health data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update health data',
      error: error.message
    });
  }
});

// DELETE /api/healthdata/:id - Delete health data
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const healthData = await HealthData.findByIdAndDelete(id);
    
    if (!healthData) {
      return res.status(404).json({
        success: false,
        message: 'Health data not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Health data deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting health data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete health data',
      error: error.message
    });
  }
});

module.exports = router;
