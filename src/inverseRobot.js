'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);

  if (new Set(values).size !== values.length) {
    return null;
  }

  const invRobot = {};

  Object.keys(robot).forEach(key => {
    invRobot[robot[key]] = key;
  });

  return invRobot;
}

module.exports = inverseRobot;
