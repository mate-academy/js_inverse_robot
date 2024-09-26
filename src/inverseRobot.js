'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};
  const robotValues = [ ...Object.values(robot) ];
  const uniqueValues = [ ...new Set(robotValues) ];

  if (robotValues.length === uniqueValues.length) {
    for (const [key, value] of Object.entries(robot)) {
      repairedRobot[value] = key;
    }

    return repairedRobot;
  }

  return null;
}

module.exports = inverseRobot;
